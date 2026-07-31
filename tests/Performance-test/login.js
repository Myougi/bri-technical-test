import http from 'k6/http';
import { check, sleep } from 'k6';
import { htmlReport } from "https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js";

export let options = {
    vus: 10,          // jumlah virtual users
    duration: '30s',  // durasi test
};

export default function () {
    let url = 'https://petstore.octoperf.com/actions/Account.action';
    let payload = {
        username: 'brilian2026',
        password: 'BRI2026',
        signon: 'Login',
    };

    let headers = { 'Content-Type': 'application/x-www-form-urlencoded' };

    let res = http.post(url, payload, { headers: headers });

    // Assertion/Validasi: pastikan login sukses bukan hanya HTTP 200
    check(res, {
        'status is 200': (r) => r.status === 200,
        'login success message found': (r) =>
            r.body.includes('Welcome') || r.body.includes('Sign-Off'),
    });

    sleep(1);
}

export function handleSummary(data) {
    return {
        "tests/Performance-test/summary.html": htmlReport(data),
    };
}