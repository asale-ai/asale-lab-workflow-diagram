export function drawScene(canvas, scene, phase) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const [core, ring, moon] = scene.palette;
  const tilt = scene.tilt * Math.PI / 180;
  ctx.clearRect(0, 0, 440, 256);
  ctx.save();
  ctx.translate(220, 128);
  ctx.beginPath();
  ctx.ellipse(0, 0, scene.radius, scene.radius * .38, tilt, 0, 2 * Math.PI);
  ctx.strokeStyle = ring;
  ctx.lineWidth = 2;
  ctx.stroke();

  const satellites = Array.from({length:scene.moons}, (_, index) => phase + index * 2 * Math.PI / scene.moons);
  function satellite(angle) {
    const x = Math.cos(angle) * scene.radius;
    const y = Math.sin(angle) * scene.radius * .38;
    const front = y >= 0;
    ctx.beginPath();
    ctx.fillStyle = front ? moon : moon + '99';
    ctx.arc(x * Math.cos(tilt) - y * Math.sin(tilt), x * Math.sin(tilt) + y * Math.cos(tilt), front ? 7 : 5, 0, 2 * Math.PI);
    ctx.fill();
  }
  satellites.filter(angle => Math.sin(angle) < 0).forEach(satellite);
  const glow = ctx.createRadialGradient(-scene.core * .25, -scene.core * .3, 0, 0, 0, scene.core);
  glow.addColorStop(0, '#FFFFFF');
  glow.addColorStop(.45, core);
  glow.addColorStop(1, '#101529');
  ctx.beginPath();
  ctx.arc(0, 0, scene.core, 0, 2 * Math.PI);
  ctx.fillStyle = glow;
  ctx.fill();
  satellites.filter(angle => Math.sin(angle) >= 0).forEach(satellite);
  ctx.restore();
}
