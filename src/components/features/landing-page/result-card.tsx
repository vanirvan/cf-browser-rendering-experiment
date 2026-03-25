import { useWebScrapStore } from '#/services/stores/web-scrap-store'

export function ResultCard() {
  const { data } = useWebScrapStore()

  return (
    <div className="flex flex-col gap-6">
      <img src={`data:image/png;base64,${data.screenshot}`} alt="" />
      {data.metadata.map((item) => (
        <div key={item.key}>
          <p>{item.key}</p>
          <p>{item.value}</p>
        </div>
      ))}
      <p>{data.markdown}</p>
    </div>
  )
}
