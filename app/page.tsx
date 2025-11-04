'use client'

import { useState, useEffect } from 'react'

interface Team {
  name: string
  position: number
  points: number
  goalsFor: number
  goalsAgainst: number
}

interface Prediction {
  homeWin: number
  draw: number
  awayWin: number
  predictedOutcome: string
  confidence: number
  expectedScore: string
}

export default function Home() {
  const [teams, setTeams] = useState<Team[]>([])
  const [homeTeam, setHomeTeam] = useState<string>('')
  const [awayTeam, setAwayTeam] = useState<string>('')
  const [prediction, setPrediction] = useState<Prediction | null>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchTeams()
  }, [])

  const fetchTeams = async () => {
    try {
      const response = await fetch('/api/teams')
      const data = await response.json()
      setTeams(data)
    } catch (error) {
      console.error('Error fetching teams:', error)
    }
  }

  const handlePredict = async () => {
    if (!homeTeam || !awayTeam) {
      alert('Please select both teams')
      return
    }

    if (homeTeam === awayTeam) {
      alert('Please select different teams')
      return
    }

    setLoading(true)
    try {
      const response = await fetch('/api/predict', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ homeTeam, awayTeam }),
      })
      const data = await response.json()
      setPrediction(data)
    } catch (error) {
      console.error('Error predicting:', error)
      alert('Error making prediction')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          <h1 className="text-4xl font-bold text-center mb-2 text-gray-800">
            ⚽ 3. Liga Match Predictor
          </h1>
          <p className="text-center text-gray-600 mb-8">
            Machine Learning powered predictions using Random Forest algorithm
          </p>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Home Team
              </label>
              <select
                value={homeTeam}
                onChange={(e) => setHomeTeam(e.target.value)}
                className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none"
              >
                <option value="">Select Home Team</option>
                {teams.map((team) => (
                  <option key={team.name} value={team.name}>
                    {team.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Away Team
              </label>
              <select
                value={awayTeam}
                onChange={(e) => setAwayTeam(e.target.value)}
                className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none"
              >
                <option value="">Select Away Team</option>
                {teams.map((team) => (
                  <option key={team.name} value={team.name}>
                    {team.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button
            onClick={handlePredict}
            disabled={loading || !homeTeam || !awayTeam}
            className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold py-4 rounded-lg hover:from-purple-700 hover:to-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-105"
          >
            {loading ? 'Predicting...' : 'Predict Match Result'}
          </button>

          {prediction && (
            <div className="mt-8 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl p-6 border-2 border-purple-200">
              <h2 className="text-2xl font-bold text-center mb-4 text-gray-800">
                Prediction Results
              </h2>

              <div className="bg-white rounded-lg p-4 mb-4">
                <div className="text-center mb-4">
                  <span className="text-3xl font-bold text-purple-600">
                    {prediction.predictedOutcome}
                  </span>
                  <p className="text-sm text-gray-600 mt-1">
                    Confidence: {prediction.confidence}%
                  </p>
                  <p className="text-lg text-gray-700 mt-2">
                    Expected Score: {prediction.expectedScore}
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="bg-white rounded-lg p-3">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-semibold text-gray-700">Home Win</span>
                    <span className="font-bold text-purple-600">{prediction.homeWin}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className="bg-green-500 h-3 rounded-full transition-all"
                      style={{ width: `${prediction.homeWin}%` }}
                    ></div>
                  </div>
                </div>

                <div className="bg-white rounded-lg p-3">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-semibold text-gray-700">Draw</span>
                    <span className="font-bold text-purple-600">{prediction.draw}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className="bg-yellow-500 h-3 rounded-full transition-all"
                      style={{ width: `${prediction.draw}%` }}
                    ></div>
                  </div>
                </div>

                <div className="bg-white rounded-lg p-3">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-semibold text-gray-700">Away Win</span>
                    <span className="font-bold text-purple-600">{prediction.awayWin}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className="bg-red-500 h-3 rounded-full transition-all"
                      style={{ width: `${prediction.awayWin}%` }}
                    ></div>
                  </div>
                </div>
              </div>

              <div className="mt-4 text-xs text-center text-gray-500">
                Predictions based on Random Forest ML algorithm analyzing team statistics
              </div>
            </div>
          )}

          {teams.length > 0 && (
            <div className="mt-8">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Current Standings</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-100">
                    <tr>
                      <th className="p-2 text-left">Pos</th>
                      <th className="p-2 text-left">Team</th>
                      <th className="p-2 text-center">Pts</th>
                      <th className="p-2 text-center">GF</th>
                      <th className="p-2 text-center">GA</th>
                    </tr>
                  </thead>
                  <tbody>
                    {teams.slice(0, 10).map((team, idx) => (
                      <tr key={team.name} className="border-b hover:bg-gray-50">
                        <td className="p-2 font-semibold">{idx + 1}</td>
                        <td className="p-2">{team.name}</td>
                        <td className="p-2 text-center font-bold">{team.points}</td>
                        <td className="p-2 text-center">{team.goalsFor}</td>
                        <td className="p-2 text-center">{team.goalsAgainst}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
