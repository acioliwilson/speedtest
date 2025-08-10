"use client"

import { motion } from "framer-motion"

interface SpeedometerProps {
  speed: number
  maxSpeed?: number
  unit?: string
}

export function Speedometer({ speed, maxSpeed = 200, unit = "Mbps" }: SpeedometerProps) {
  // Mapeia a velocidade para um ângulo entre -120 e 120 graus para o ponteiro
  // O intervalo total é de 240 graus.
  const angle = Math.min(Math.max(speed / maxSpeed, 0), 1) * 240 - 120

  return (
    <div className="relative w-[320px] h-[160px] overflow-hidden rounded-t-[10rem] bg-gray-800 shadow-lg">
      {/* Anel externo do velocímetro */}
      <div className="absolute inset-0 rounded-t-[10rem] border-[6px] border-gray-700" />

      {/* Rótulos de velocidade simplificados (0, 100, 200) */}
      <div className="absolute bottom-8 left-10 text-sm text-gray-400 font-mono">0</div>
      <div className="absolute bottom-16 left-1/2 -translate-x-1/2 text-sm text-gray-400 font-mono">
        {Math.round(maxSpeed / 2)}
      </div>
      <div className="absolute bottom-8 right-10 text-sm text-gray-400 font-mono">{maxSpeed}</div>

      {/* Ponteiro do velocímetro */}
      <motion.div
        className="absolute bottom-0 left-1/2 w-1 h-32 bg-red-500 rounded-t-full"
        initial={{ rotate: -120 }} // Posição inicial do ponteiro (0 Mbps)
        animate={{ rotate: angle }} // Anima para o ângulo calculado com base na velocidade
        transition={{ type: "spring", stiffness: 100, damping: 20 }} // Animação suave tipo mola
        style={{ transformOrigin: "50% 100%" }} // Define o ponto de pivô na parte inferior central
      >
        {/* Ponta do ponteiro */}
        <div className="absolute -top-1 w-2 h-2 rounded-full bg-red-500 left-1/2 -translate-x-1/2" />
      </motion.div>

      {/* Pivô central do ponteiro */}
      <div className="absolute bottom-0 left-1/2 w-6 h-6 rounded-full bg-gray-600 border-2 border-gray-500 -translate-x-1/2 translate-y-1/2 flex items-center justify-center">
        <div className="w-2 h-2 rounded-full bg-white" />
      </div>

      {/* Exibição da velocidade atual */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-3xl font-bold text-white">
        {Math.round(speed)}
        <span className="text-base font-normal text-gray-400 ml-1">{unit}</span>
      </div>
    </div>
  )
}
