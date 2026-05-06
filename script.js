function optimize() {
  let engagement = document.getElementById("engagement").value;
  let activity = document.getElementById("activity").value;
  let content = document.getElementById("content").value;

  fetch('/optimize', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      engagement: engagement,
      activity: activity,
      content: content
    })
  })
  .then(res => res.json())
  .then(data => {
    document.getElementById("result").innerHTML = `
      <p>📊 Score: ${data.score}</p>
      <p>📱 Platform: ${data.platform}</p>
      <p>⏰ Best Time: ${data.time}</p>
      <p>⚡ Strategy: ${data.strategy}</p>
    `;
  });
}