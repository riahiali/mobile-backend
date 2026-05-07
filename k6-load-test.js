import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '10s', target: 100 }, // Ramps up to 100 VUs
    { duration: '30s', target: 500 }, // Spikes to 500 VUs for stress testing
    { duration: '10s', target: 0 },   // Ramps down
  ],
  thresholds: {
    http_req_duration: ['p(95)<100'], // 95% of requests must complete below 100ms
  },
};

export default function () {
  const res = http.get('http://localhost:3000/api/health');
  check(res, {
    'is status 200': (r) => r.status === 200,
    'latency is low': (r) => r.timings.duration < 100,
  });
  sleep(0.1);
}
