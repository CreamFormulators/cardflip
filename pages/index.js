// pages/index.js
import dynamic from "next/dynamic"
import withClick from "@/components/withClick"
import SimpleCard from "@/components/SimpleCard"

const Flippable = withClick(SimpleCard)

export default function Home() {
  return (
    <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: 32 }}>
      <Flippable width="320px" height="220px" />
    </main>
  )
}