import dns from "node:dns";
import { MongoClient } from "mongodb";

// mongodb+srv:// 주소는 DNS SRV 조회가 필요합니다. PC의 DNS 설정 때문에 조회가 실패하면
// .env.local에 MONGODB_DNS_SERVERS=8.8.8.8,1.1.1.1 처럼 사용할 DNS 서버를 지정할 수 있습니다.
function applyDnsServers() {
  const servers = process.env.MONGODB_DNS_SERVERS?.split(",")
    .map((server) => server.trim())
    .filter(Boolean);
  if (!servers?.length) return;
  // MongoDB 드라이버는 dns.promises를 쓰는데, dns.setServers만으로는 바로 반영되지 않아 둘 다 지정합니다.
  dns.setServers(servers);
  dns.promises.setServers(servers);
}

const globalForMongo = globalThis as unknown as {
  _mongoClientPromise?: Promise<MongoClient>;
};

/**
 * MongoDB 클라이언트를 재사용합니다. (개발 중 핫 리로드·서버리스 환경에서 연결 폭증 방지)
 * MONGODB_URI가 없으면 null을 반환합니다.
 */
export function getMongoClient(): Promise<MongoClient> | null {
  const uri = process.env.MONGODB_URI;
  if (!uri) return null;

  if (!globalForMongo._mongoClientPromise) {
    applyDnsServers();
    globalForMongo._mongoClientPromise = new MongoClient(uri)
      .connect()
      .catch((error) => {
        // 실패한 연결을 캐시해 두면 이후 요청이 계속 실패하므로, 다음 요청에서 다시 시도하게 합니다.
        globalForMongo._mongoClientPromise = undefined;
        throw error;
      });
  }
  return globalForMongo._mongoClientPromise;
}

export async function getClicksCollection() {
  const clientPromise = getMongoClient();
  if (!clientPromise) return null;
  const client = await clientPromise;
  return client
    .db(process.env.MONGODB_DB ?? "linknamu")
    .collection<{ _id: string; count: number; updatedAt: Date }>("clicks");
}
