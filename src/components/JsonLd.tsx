/** JSON-LD 放 body：预渲染时随页面输出，客户端路由切换时也跟着换，不用改写 <head> */
export default function JsonLd({ data }: { data: object | object[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
}
