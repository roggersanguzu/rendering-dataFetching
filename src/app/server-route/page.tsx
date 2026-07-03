import { serverUtils } from "@/utils/server-utils";
export default function ServerRoute() {
  const result = serverUtils();
  return (
    <>
      <h1>Server Route{result}</h1>
    </>
  );
}
