"use client"

import { useState, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Speedometer } from "@/components/speedometer"

export default function SpeedTestPage() {
  const [testState, setTestState] = useState<"idle" | "downloading" | "uploading" | "finished">("idle")
  const [downloadSpeed, setDownloadSpeed] = useState(0)
  const [uploadSpeed, setUploadSpeed] = useState(0)
  const [currentDisplaySpeed, setCurrentDisplaySpeed] = useState(0) // Velocidade para o velocímetro

  const maxSpeed = 200 // Velocidade máxima para o medidor

  const startTest = useCallback(() => {
    setTestState("downloading")
    setDownloadSpeed(0)
    setUploadSpeed(0)
    setCurrentDisplaySpeed(0)

    let currentSimulatedSpeed = 0
    const phaseDuration = 3000 // 3 segundos por fase (download/upload)
    const intervalTime = 50 // Atualiza a cada 50ms

    // Simular Download
    const downloadInterval = setInterval(() => {
      currentSimulatedSpeed += Math.random() * (maxSpeed / (phaseDuration / intervalTime)) * 1.5 // Incremento aleatório
      if (currentSimulatedSpeed > maxSpeed) currentSimulatedSpeed = maxSpeed
      setDownloadSpeed(Math.round(currentSimulatedSpeed))
      setCurrentDisplaySpeed(Math.round(currentSimulatedSpeed))
    }, intervalTime)

    setTimeout(() => {
      clearInterval(downloadInterval)
      setTestState("uploading")
      currentSimulatedSpeed = 0 // Reinicia para o upload
      setCurrentDisplaySpeed(0)

      // Simular Upload
      const uploadInterval = setInterval(() => {
        currentSimulatedSpeed += Math.random() * (maxSpeed / (phaseDuration / intervalTime)) * 1.2 // Incremento aleatório
        if (currentSimulatedSpeed > maxSpeed) currentSimulatedSpeed = maxSpeed
        setUploadSpeed(Math.round(currentSimulatedSpeed))
        setCurrentDisplaySpeed(Math.round(currentSimulatedSpeed))
      }, intervalTime)

      setTimeout(() => {
        clearInterval(uploadInterval)
        setTestState("finished")
        setCurrentDisplaySpeed(0) // Reinicia o velocímetro após o teste
      }, phaseDuration)
    }, phaseDuration)
  }, [maxSpeed])

  const getStatusText = () => {
    switch (testState) {
      case "idle":
        return "Pronto para iniciar o teste"
      case "downloading":
        return "Testando velocidade de download..."
      case "uploading":
        return "Testando velocidade de upload..."
      case "finished":
        return "Teste concluído!"
      default:
        return ""
    }
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-950 text-gray-50 p-4">
      <Card className="w-full max-w-md bg-gray-900 border-gray-800 text-gray-50 shadow-xl">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold">Teste de Velocidade da Internet</CardTitle>
          <p className="text-gray-400 mt-2">{getStatusText()}</p>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-8">
          <Speedometer speed={currentDisplaySpeed} maxSpeed={maxSpeed} />

          <div className="grid grid-cols-2 gap-4 w-full text-center">
            <div className="flex flex-col items-center">
              <span className="text-gray-400 text-sm">Download</span>
              <span className="text-3xl font-bold text-green-400">
                {testState === "finished" ? downloadSpeed : "--"}
              </span>
              <span className="text-gray-400 text-sm">Mbps</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-gray-400 text-sm">Upload</span>
              <span className="text-3xl font-bold text-blue-400">{testState === "finished" ? uploadSpeed : "--"}</span>
              <span className="text-gray-400 text-sm">Mbps</span>
            </div>
          </div>

          <Button
            onClick={startTest}
            disabled={testState !== "idle" && testState !== "finished"}
            className="w-full py-3 text-lg font-semibold bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white rounded-lg shadow-md transition-all duration-300 ease-in-out"
          >
            {testState === "idle" ? "Iniciar Teste" : testState === "finished" ? "Testar Novamente" : "Testando..."}
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
