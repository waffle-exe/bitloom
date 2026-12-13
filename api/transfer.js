export function estimate(tier, speed) {
  const levels = [3, 4, 8],
    amounts = [628914041, 804647929, 1576634361];
  const i = levels.indexOf(tier);
  if (i < 0 || !Number.isFinite(speed) || speed < 1 || speed > 10000)
    throw Error("Invalid input");
  return {
    bytes: amounts[i],
    increment: amounts[i] - (amounts[i - 1] || 0),
    seconds: (amounts[i] * 8) / (speed * 1e6),
  };
}
export default function transfer(req, res) {
  try {
    res.setHeader("Content-Type", "application/json");
    const p = new URL(req.url, "http://localhost").searchParams;
    res.end(
      JSON.stringify(estimate(Number(p.get("tier")), Number(p.get("speed")))),
    );
  } catch {
    res.statusCode = 400;
    res.end("Invalid tier or speed");
  }
}
