const https = require('https');
const fs = require('fs');

const url = 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzEwMjBlZDVjZDNiYzQ0ZDRhM2UzZTIwZDdlY2E2ZmRiEgsSBxD885uKxhAYAZIBJAoKcHJvamVjdF9pZBIWQhQxNDg0NDk2MTAyODQxNTc5MTAxOA&filename=&opi=89354086';

https.get(url, (res) => {
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  res.on('end', () => {
    console.log('Fetched length:', data.length);
    fs.writeFileSync('landing_test.html', data);
  });
}).on('error', (err) => {
  console.error('Error:', err.message);
});
