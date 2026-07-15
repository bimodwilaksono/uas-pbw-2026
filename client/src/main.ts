import './index.css';

document.querySelector<HTMLDivElement>('#root')!.innerHTML = `
  <div>
    <h1 class="text-3xl font-bold underline">
      Vanilla TS App
    </h1>
    <p class="mt-4">
      Welcome to the vanilla TS template with Tailwind CSS!
    </p>
  </div>
`;
