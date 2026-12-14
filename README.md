# async-task-runner

Small TypeScript helpers for running async work safely: waiting, retrying and timing out.

## What's in it
- `wait(ms)`: pause for a number of milliseconds
- `retry(fn, attempts, delayMs)`: try an async job again if it fails
- `withTimeout(promise, ms)`: give up if a job takes too long

## Example
```ts
const price = await retry(() => withTimeout(getBitcoinPrice(), 3000), 3, 500);
```

## Run the tests
```bash
npm install
npm test
```

## Next
- A concurrency limit, so you can run many jobs but only N at a time