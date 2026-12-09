const BLOCKED_ROOTS = ["tiktok.com"];
const UPSTREAM_DOH = "https://cloudflare-dns.com/dns-query";

function isBlocked(qname: string): boolean {
	const host = qname.toLowerCase().replace(/\.$/, "");
	return BLOCKED_ROOTS.some(
		(root) => host === root || host.endsWith(`.${root}`)
	);
}

function base64UrlToBytes(b64url: string): Uint8Array {
	const b64 = b64url.replace(/-/g, "+").replace(/_/g, "/");
	const pad = b64.length % 4 === 0 ? "" : "=".repeat(4 - (b64.length % 4));
	const bin = atob(b64 + pad);
	const out = new Uint8Array(bin.length);
	for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
	return out;
}

// Parse QNAME pertama dan panjang question section
function parseFirstQuestion(pkt: Uint8Array): {
	qname: string;
	qtype: number;
	qclass: number;
	questionEnd: number;
} | null {
	if (pkt.length < 17) return null;
	let offset = 12;
	const labels: string[] = [];

	while (offset < pkt.length) {
		const len = pkt[offset++];
		if (len === 0) break;
		if ((len & 0xc0) === 0xc0 || offset + len > pkt.length) return null;
		labels.push(
			new TextDecoder().decode(pkt.subarray(offset, offset + len))
		);
		offset += len;
	}

	if (offset + 4 > pkt.length) return null;
	const view = new DataView(pkt.buffer, pkt.byteOffset, pkt.byteLength);
	const qtype = view.getUint16(offset, false);
	const qclass = view.getUint16(offset + 2, false);

	return {
		qname: labels.join("."),
		qtype,
		qclass,
		questionEnd: offset + 4
	};
}

// Rak respons sinkhole A=0.0.0.0 atau NXDOMAIN (rcode=3)
function buildBlockedResponse(
	query: Uint8Array,
	questionEnd: number,
	qtype: number,
	qclass: number
): Uint8Array {
	const useSinkholeA = qtype === 1 && qclass === 1; // A + IN
	const answerLen = useSinkholeA ? 16 : 0; // name ptr(2) + type(2) + class(2) + ttl(4) + rdlen(2) + ipv4(4)
	const resp = new Uint8Array(questionEnd + answerLen);
	resp.set(query.subarray(0, questionEnd), 0);

	const view = new DataView(resp.buffer, resp.byteOffset, resp.byteLength);
	// Flags: QR=1 (0x8000), RD=1 (0x0100), RA=1 (0x0080), RCODE=0 (sinkhole) atau 3 (NXDOMAIN)
	const rcode = useSinkholeA ? 0 : 3;
	view.setUint16(2, 0x8180 | rcode, false);
	view.setUint16(4, 1, false); // QDCOUNT = 1
	view.setUint16(6, useSinkholeA ? 1 : 0, false); // ANCOUNT
	view.setUint16(8, 0, false); // NSCOUNT
	view.setUint16(10, 0, false); // ARCOUNT

	if (useSinkholeA) {
		let p = questionEnd;
		view.setUint16(p, 0xc00c, false);
		p += 2; // pointer ke QNAME di offset 12
		view.setUint16(p, 1, false);
		p += 2; // TYPE A
		view.setUint16(p, 1, false);
		p += 2; // CLASS IN
		view.setUint32(p, 60, false);
		p += 4; // TTL = 60s
		view.setUint16(p, 4, false);
		p += 2; // RDLENGTH = 4
		resp.set([0, 0, 0, 0], p); // 0.0.0.0
	}

	return resp;
}

export default {
	async fetch(request: Request): Promise<Response> {
		const url = new URL(request.url);
		if (url.pathname !== "/dns-query") {
			return new Response("Not Found", { status: 404 });
		}

		let queryBytes: Uint8Array;
		if (request.method === "GET") {
			const dnsParam = url.searchParams.get("dns");
			if (!dnsParam)
				return new Response("Missing dns param", { status: 400 });
			queryBytes = base64UrlToBytes(dnsParam);
		} else if (request.method === "POST") {
			queryBytes = new Uint8Array(await request.arrayBuffer());
		} else {
			return new Response("Method Not Allowed", { status: 405 });
		}

		const parsed = parseFirstQuestion(queryBytes);
		if (parsed && isBlocked(parsed.qname)) {
			const blockedPacket = buildBlockedResponse(
				queryBytes,
				parsed.questionEnd,
				parsed.qtype,
				parsed.qclass
			);
			return new Response(blockedPacket, {
				headers: {
					"Content-Type": "application/dns-message",
					"Cache-Control": "public, max-age=60"
				}
			});
		}

		// Teruskan query normal ke upstream DoH
		const upstreamRes = await fetch(
			request.method === "GET"
				? `${UPSTREAM_DOH}?dns=${encodeURIComponent(url.searchParams.get("dns")!)}`
				: UPSTREAM_DOH,
			{
				method: request.method,
				headers: {
					Accept: "application/dns-message",
					...(request.method === "POST"
						? { "Content-Type": "application/dns-message" }
						: {})
				},
				body: request.method === "POST" ? queryBytes : undefined
			}
		);

		return new Response(upstreamRes.body, {
			status: upstreamRes.status,
			headers: {
				"Content-Type": "application/dns-message",
				"Cache-Control":
					upstreamRes.headers.get("Cache-Control") ?? "no-store"
			}
		});
	}
};
