// A short approach route that ends at the pickup point.
export const buildApproach = (p) => [
  [p[0] - 0.011, p[1] - 0.012], [p[0] - 0.011, p[1] - 0.002], [p[0] - 0.002, p[1] - 0.002], p,
]
// Point along a polyline for progress t in [0, 1].
export function positionAt(path, t) {
  const lens = path.slice(1).map((pt, i) => Math.hypot(pt[0] - path[i][0], pt[1] - path[i][1]))
  let d = t * lens.reduce((a, b) => a + b, 0)
  for (let i = 0; i < lens.length; i++) {
    if (d <= lens[i] || i === lens.length - 1) {
      const k = lens[i] ? Math.min(d / lens[i], 1) : 1
      return [path[i][0] + (path[i + 1][0] - path[i][0]) * k, path[i][1] + (path[i + 1][1] - path[i][1]) * k]
    }
    d -= lens[i]
  }
  return path[path.length - 1]
}
