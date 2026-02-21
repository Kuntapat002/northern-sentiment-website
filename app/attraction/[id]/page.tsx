import { AttractionDetails } from "@/components/attraction-details"

interface AttractionPageProps {
  params: {
    id: string
  }
}

export default function AttractionPage({ params }: AttractionPageProps) {
  return (
    <div className="min-h-screen bg-gray-900">
      <AttractionDetails attractionId={params.id} />
    </div>
  )
}
