import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

function hasTelegramLaunch(): boolean {
  if (new URLSearchParams(location.hash.slice(1)).has('tgWebAppData')) {
    return true;
  }
  try {
    // The Telegram SDK saves its launch parameters here for in-app reloads.
    return Boolean(
      JSON.parse(sessionStorage.getItem('__telegram__initParams') ?? '{}')?.tgWebAppData,
    );
  } catch {
    return false;
  }
}

async function start(): Promise<void> {
  // A portfolio visitor can open the sample account without contacting Telegram.
  if (
    new URLSearchParams(location.search).get('demo') !== '1' &&
    hasTelegramLaunch() &&
    !window.Telegram?.WebApp
  ) {
    await new Promise<void>((resolve) => {
      const sdk = document.createElement('script');
      sdk.src = 'https://telegram.org/js/telegram-web-app.js';
      sdk.onload = sdk.onerror = () => resolve();
      document.head.appendChild(sdk);
    });
  }

  await bootstrapApplication(App, appConfig);
}

start().catch((err) => console.error(err));
