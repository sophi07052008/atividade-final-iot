# Atividade Final - Sistema IoT de Controle e Monitoramento de Luminosidade (Web e Mobile)

- `esp32-platformio/`: firmware da ESP32 DOIT DEVKIT V1 (PlatformIO, framework Arduino).
- `mobile-react-native/`: aplicação Mobile (React Native com Expo e Axios).
- `web-react/`: front-end Web (React com Vite e Axios).

Feeds do Adafruit IO: `estadoled` e `luminosidade`.

Desafio final (modo automático): feeds `modoautomatico` (`true`/`false`) e `limiteluz` (0 a 100).

GPIOs: LED no GPIO 14, push button no GPIO 27 e LDR no GPIO 34.

## Configuração

- ESP32: copie `esp32-platformio/include/secrets.h.example` para `secrets.h` e preencha as credenciais.
- Mobile: crie `mobile-react-native/.env.local` com `EXPO_PUBLIC_ADAFRUIT_USER` e `EXPO_PUBLIC_ADAFRUIT_KEY`.
- Web: crie `web-react/.env.local` com `ADAFRUIT_USER` e `ADAFRUIT_KEY`.

## Execução

- ESP32: Build e Upload pelo PlatformIO.
- Mobile: `npx expo start` na pasta `mobile-react-native`.
- Web: `npm run dev` na pasta `web-react`.
