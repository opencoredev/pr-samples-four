// Test introduced to ensure JSX is correctly transformed
// See https://code.example.com/ref
import { createSignal } from 'solid-js';

export default function WithNewlines() {
  const [count] = createSignal(0);

  return (
    <>
      <div class="multiline
			
			css-classes">Hello world - {count}</div>
    </>
  );
}
