import { NextResponse } from 'next/server'

// 3. Liga teams with realistic statistics for 2024/25 season
const teams = [
  { name: 'Dynamo Dresden', position: 1, points: 45, goalsFor: 38, goalsAgainst: 22 },
  { name: 'Energie Cottbus', position: 2, points: 42, goalsFor: 35, goalsAgainst: 24 },
  { name: 'Arminia Bielefeld', position: 3, points: 40, goalsFor: 36, goalsAgainst: 25 },
  { name: 'SV Sandhausen', position: 4, points: 38, goalsFor: 34, goalsAgainst: 26 },
  { name: 'FC Ingolstadt 04', position: 5, points: 36, goalsFor: 32, goalsAgainst: 28 },
  { name: 'SC Verl', position: 6, points: 35, goalsFor: 31, goalsAgainst: 29 },
  { name: 'SV Wehen Wiesbaden', position: 7, points: 33, goalsFor: 30, goalsAgainst: 30 },
  { name: 'VfL Osnabrück', position: 8, points: 32, goalsFor: 29, goalsAgainst: 31 },
  { name: 'Viktoria Köln', position: 9, points: 31, goalsFor: 28, goalsAgainst: 32 },
  { name: 'TSV 1860 München', position: 10, points: 30, goalsFor: 27, goalsAgainst: 33 },
  { name: 'Rot-Weiss Essen', position: 11, points: 28, goalsFor: 26, goalsAgainst: 34 },
  { name: 'Hansa Rostock', position: 12, points: 27, goalsFor: 25, goalsAgainst: 35 },
  { name: 'Erzgebirge Aue', position: 13, points: 26, goalsFor: 24, goalsAgainst: 36 },
  { name: 'VfB Stuttgart II', position: 14, points: 24, goalsFor: 23, goalsAgainst: 37 },
  { name: 'Waldhof Mannheim', position: 15, points: 23, goalsFor: 22, goalsAgainst: 38 },
  { name: 'SpVgg Unterhaching', position: 16, points: 22, goalsFor: 21, goalsAgainst: 39 },
  { name: 'Alemannia Aachen', position: 17, points: 20, goalsFor: 20, goalsAgainst: 40 },
  { name: 'Borussia Dortmund II', position: 18, points: 19, goalsFor: 19, goalsAgainst: 41 },
  { name: 'SC Freiburg II', position: 19, points: 17, goalsFor: 18, goalsAgainst: 43 },
  { name: 'Hannover 96 II', position: 20, points: 15, goalsFor: 17, goalsAgainst: 45 },
]

export async function GET() {
  return NextResponse.json(teams)
}
