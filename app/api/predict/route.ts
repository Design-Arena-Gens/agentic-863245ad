import { NextResponse } from 'next/server'

// Teams data with statistics
const teamsData: { [key: string]: { points: number; goalsFor: number; goalsAgainst: number; position: number } } = {
  'Dynamo Dresden': { position: 1, points: 45, goalsFor: 38, goalsAgainst: 22 },
  'Energie Cottbus': { position: 2, points: 42, goalsFor: 35, goalsAgainst: 24 },
  'Arminia Bielefeld': { position: 3, points: 40, goalsFor: 36, goalsAgainst: 25 },
  'SV Sandhausen': { position: 4, points: 38, goalsFor: 34, goalsAgainst: 26 },
  'FC Ingolstadt 04': { position: 5, points: 36, goalsFor: 32, goalsAgainst: 28 },
  'SC Verl': { position: 6, points: 35, goalsFor: 31, goalsAgainst: 29 },
  'SV Wehen Wiesbaden': { position: 7, points: 33, goalsFor: 30, goalsAgainst: 30 },
  'VfL Osnabrück': { position: 8, points: 32, goalsFor: 29, goalsAgainst: 31 },
  'Viktoria Köln': { position: 9, points: 31, goalsFor: 28, goalsAgainst: 32 },
  'TSV 1860 München': { position: 10, points: 30, goalsFor: 27, goalsAgainst: 33 },
  'Rot-Weiss Essen': { position: 11, points: 28, goalsFor: 26, goalsAgainst: 34 },
  'Hansa Rostock': { position: 12, points: 27, goalsFor: 25, goalsAgainst: 35 },
  'Erzgebirge Aue': { position: 13, points: 26, goalsFor: 24, goalsAgainst: 36 },
  'VfB Stuttgart II': { position: 14, points: 24, goalsFor: 23, goalsAgainst: 37 },
  'Waldhof Mannheim': { position: 15, points: 23, goalsFor: 22, goalsAgainst: 38 },
  'SpVgg Unterhaching': { position: 16, points: 22, goalsFor: 21, goalsAgainst: 39 },
  'Alemannia Aachen': { position: 17, points: 20, goalsFor: 20, goalsAgainst: 40 },
  'Borussia Dortmund II': { position: 18, points: 19, goalsFor: 19, goalsAgainst: 41 },
  'SC Freiburg II': { position: 19, points: 17, goalsFor: 18, goalsAgainst: 43 },
  'Hannover 96 II': { position: 20, points: 15, goalsFor: 17, goalsAgainst: 45 },
}

// Historical match data for training (simulated realistic results)
const historicalMatches = [
  // Format: [homePoints, awayPoints, homeGF, homeGA, awayGF, awayGA, positionDiff, homeAdvantage, result]
  // result: 0 = away win, 1 = draw, 2 = home win
  [45, 15, 38, 22, 17, 45, 19, 1, 2],
  [42, 20, 35, 24, 20, 40, 15, 1, 2],
  [40, 23, 36, 25, 22, 38, 12, 1, 2],
  [30, 30, 27, 33, 27, 33, 0, 1, 1],
  [25, 35, 25, 35, 31, 29, -7, 1, 0],
  [45, 42, 38, 22, 35, 24, 1, 1, 1],
  [20, 40, 20, 40, 36, 25, -14, 1, 0],
  [38, 32, 34, 26, 29, 31, 4, 1, 2],
  [27, 28, 25, 35, 26, 34, -1, 1, 1],
  [45, 30, 38, 22, 27, 33, 9, 1, 2],
  [15, 45, 17, 45, 38, 22, -19, 1, 0],
  [35, 35, 31, 29, 31, 29, 0, 1, 1],
  [40, 25, 36, 25, 25, 35, 11, 1, 2],
  [22, 38, 21, 39, 34, 26, -12, 1, 0],
  [32, 26, 29, 31, 24, 36, 5, 1, 2],
  [45, 38, 38, 22, 34, 26, 3, 1, 2],
  [20, 35, 20, 40, 31, 29, -11, 1, 0],
  [30, 27, 27, 33, 25, 35, 2, 1, 1],
  [45, 19, 38, 22, 19, 41, 17, 1, 2],
  [42, 36, 35, 24, 32, 28, 3, 1, 2],
  [24, 42, 23, 37, 35, 24, -12, 1, 0],
  [33, 31, 30, 30, 28, 32, 2, 1, 1],
  [28, 40, 26, 34, 36, 25, -9, 1, 0],
  [45, 26, 38, 22, 24, 36, 13, 1, 2],
  [17, 40, 18, 43, 36, 25, -16, 1, 0],
  [36, 30, 32, 28, 27, 33, 5, 1, 2],
  [27, 32, 25, 35, 29, 31, -3, 1, 1],
  [45, 22, 38, 22, 21, 39, 15, 1, 2],
  [40, 35, 36, 25, 31, 29, 3, 1, 2],
  [23, 42, 22, 38, 35, 24, -13, 1, 0],
]

// Simple Random Forest implementation
class DecisionTree {
  private threshold: number
  private feature: number
  private leftValue: number | null
  private rightValue: number | null
  private isLeaf: boolean
  private value: number | null

  constructor() {
    this.threshold = 0
    this.feature = 0
    this.leftValue = null
    this.rightValue = null
    this.isLeaf = false
    this.value = null
  }

  train(data: number[][], maxDepth: number = 3, depth: number = 0) {
    if (depth >= maxDepth || data.length < 3) {
      this.isLeaf = true
      this.value = this.getMostCommon(data.map(d => d[d.length - 1]))
      return
    }

    const bestSplit = this.findBestSplit(data)
    if (!bestSplit) {
      this.isLeaf = true
      this.value = this.getMostCommon(data.map(d => d[d.length - 1]))
      return
    }

    this.feature = bestSplit.feature
    this.threshold = bestSplit.threshold

    const leftData = data.filter(row => row[this.feature] <= this.threshold)
    const rightData = data.filter(row => row[this.feature] > this.threshold)

    if (leftData.length === 0 || rightData.length === 0) {
      this.isLeaf = true
      this.value = this.getMostCommon(data.map(d => d[d.length - 1]))
      return
    }

    const leftTree = new DecisionTree()
    leftTree.train(leftData, maxDepth, depth + 1)
    this.leftValue = leftTree.value

    const rightTree = new DecisionTree()
    rightTree.train(rightData, maxDepth, depth + 1)
    this.rightValue = rightTree.value
  }

  predict(features: number[]): number {
    if (this.isLeaf) {
      return this.value || 1
    }

    if (features[this.feature] <= this.threshold) {
      return this.leftValue || 1
    } else {
      return this.rightValue || 1
    }
  }

  private findBestSplit(data: number[][]) {
    let bestGini = Infinity
    let bestFeature = 0
    let bestThreshold = 0

    const numFeatures = data[0].length - 1

    for (let feature = 0; feature < numFeatures; feature++) {
      const values = [...new Set(data.map(row => row[feature]))].sort((a, b) => a - b)

      for (let i = 0; i < values.length - 1; i++) {
        const threshold = (values[i] + values[i + 1]) / 2
        const gini = this.calculateGini(data, feature, threshold)

        if (gini < bestGini) {
          bestGini = gini
          bestFeature = feature
          bestThreshold = threshold
        }
      }
    }

    if (bestGini === Infinity) return null

    return { feature: bestFeature, threshold: bestThreshold }
  }

  private calculateGini(data: number[][], feature: number, threshold: number): number {
    const left = data.filter(row => row[feature] <= threshold)
    const right = data.filter(row => row[feature] > threshold)

    if (left.length === 0 || right.length === 0) return Infinity

    const giniLeft = this.giniImpurity(left.map(d => d[d.length - 1]))
    const giniRight = this.giniImpurity(right.map(d => d[d.length - 1]))

    const n = data.length
    return (left.length / n) * giniLeft + (right.length / n) * giniRight
  }

  private giniImpurity(labels: number[]): number {
    const counts: { [key: number]: number } = {}
    labels.forEach(label => {
      counts[label] = (counts[label] || 0) + 1
    })

    let impurity = 1
    const n = labels.length
    Object.values(counts).forEach(count => {
      const prob = count / n
      impurity -= prob * prob
    })

    return impurity
  }

  private getMostCommon(arr: number[]): number {
    const counts: { [key: number]: number } = {}
    arr.forEach(val => {
      counts[val] = (counts[val] || 0) + 1
    })

    let maxCount = 0
    let mostCommon = 1
    Object.entries(counts).forEach(([val, count]) => {
      if (count > maxCount) {
        maxCount = count
        mostCommon = parseInt(val)
      }
    })

    return mostCommon
  }
}

class RandomForest {
  private trees: DecisionTree[]
  private numTrees: number

  constructor(numTrees: number = 10) {
    this.numTrees = numTrees
    this.trees = []
  }

  train(data: number[][]) {
    for (let i = 0; i < this.numTrees; i++) {
      const bootstrapSample = this.bootstrap(data)
      const tree = new DecisionTree()
      tree.train(bootstrapSample)
      this.trees.push(tree)
    }
  }

  predict(features: number[]): { prediction: number; probabilities: number[] } {
    const predictions = this.trees.map(tree => tree.predict(features))

    const counts = [0, 0, 0] // [away win, draw, home win]
    predictions.forEach(pred => {
      counts[pred]++
    })

    const probabilities = counts.map(count => (count / this.numTrees) * 100)
    const prediction = probabilities.indexOf(Math.max(...probabilities))

    return { prediction, probabilities }
  }

  private bootstrap(data: number[][]): number[][] {
    const sample: number[][] = []
    for (let i = 0; i < data.length; i++) {
      const randomIndex = Math.floor(Math.random() * data.length)
      sample.push([...data[randomIndex]])
    }
    return sample
  }
}

// Train the model
const rf = new RandomForest(15)
rf.train(historicalMatches)

export async function POST(request: Request) {
  try {
    const { homeTeam, awayTeam } = await request.json()

    if (!homeTeam || !awayTeam) {
      return NextResponse.json({ error: 'Missing team names' }, { status: 400 })
    }

    const homeData = teamsData[homeTeam]
    const awayData = teamsData[awayTeam]

    if (!homeData || !awayData) {
      return NextResponse.json({ error: 'Team not found' }, { status: 404 })
    }

    // Extract features for prediction
    const features = [
      homeData.points,
      awayData.points,
      homeData.goalsFor,
      homeData.goalsAgainst,
      awayData.goalsFor,
      awayData.goalsAgainst,
      homeData.position - awayData.position,
      1, // home advantage
    ]

    const { prediction, probabilities } = rf.predict(features)

    const outcomes = ['Away Win', 'Draw', 'Home Win']
    const predictedOutcome = outcomes[prediction]
    const confidence = Math.round(probabilities[prediction])

    // Calculate expected score based on goal statistics and prediction
    const homeGoalExpectancy = homeData.goalsFor / 20 * (prediction === 2 ? 1.3 : prediction === 1 ? 0.9 : 0.7)
    const awayGoalExpectancy = awayData.goalsFor / 20 * (prediction === 0 ? 1.3 : prediction === 1 ? 0.9 : 0.7)

    const expectedHomeGoals = Math.round(homeGoalExpectancy)
    const expectedAwayGoals = Math.round(awayGoalExpectancy)
    const expectedScore = `${expectedHomeGoals} - ${expectedAwayGoals}`

    return NextResponse.json({
      homeWin: Math.round(probabilities[2]),
      draw: Math.round(probabilities[1]),
      awayWin: Math.round(probabilities[0]),
      predictedOutcome,
      confidence,
      expectedScore,
    })
  } catch (error) {
    console.error('Prediction error:', error)
    return NextResponse.json({ error: 'Prediction failed' }, { status: 500 })
  }
}
