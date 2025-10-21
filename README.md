# 🦇 Bat Signal App

Um aplicativo desenvolvido em **React Native com TypeScript** que simula o acionamento do lendário **Bat-Sinal de Gotham City**!
Com uma interface simples e interativa, o usuário pode acionar o sinal do Batman, preencher um formulário de contato e receber uma confirmação personalizada — tudo em uma única experiência fluida.

---

## 💻 Sobre o Projeto

O **Bat Signal App** é um projeto mobile que combina **animação, interação e transições de tela** de forma leve e elegante.

Na tela inicial, o usuário visualiza uma imagem do **Batman** e um botão **"Active Bat Signal"**.
Ao clicar no botão, a imagem e o botão desaparecem e um **formulário** é exibido com os seguintes campos:

* 🧍 Nome
* 📞 Telefone
* 📍 Localização
* 📝 Observações

Após preencher e enviar o formulário, uma mensagem personalizada aparece:

> “<Nome do usuário>, sua mensagem foi enviada!”

Essa mensagem permanece na tela por **3 segundos** antes de retornar automaticamente à tela inicial.

---

## ⚙️ Tecnologias Utilizadas

* ⚛️ **React Native**
* 🧠 **TypeScript**
* 🎨 **StyleSheet**
* 📦 **Expo** (para desenvolvimento e execução simplificada)

---

## 📱 Funcionalidades

✅ Exibe imagem do Batman e botão inicial
✅ Transição suave para o formulário ao acionar o Bat-Sinal
✅ Validação e envio das informações do formulário
✅ Exibição de mensagem personalizada temporária
✅ Retorno automático à tela inicial após 3 segundos

---

## 🚀 Como Executar o Projeto

### 1️⃣ Clonar o repositório

```bash
git clone https://github.com/seu-usuario/bat-signal-app.git
```

### 2️⃣ Instalar as dependências

```bash
cd bat-signal-app
npm install
# ou
yarn install
```

### 3️⃣ Executar o aplicativo

Se estiver usando **Expo CLI**:

```bash
npx expo start
```

Abra o app no seu celular com o **Expo Go** (Android/iOS) ou em um **emulador**.

---

## 🧠 Conceitos Aplicados

* Controle de estado com **useState**
* Condicionais de renderização para alternar entre telas
* Manipulação de **inputs** com React Hook Form (ou useState)
* Uso de **temporizador (setTimeout)** para retorno automático
* Boas práticas com **TypeScript** para tipagem e segurança

---

## 🎨 Demonstração (Exemplo Visual)

![Tela Home](assets/screen.jpeg)

---

## 🦇 Autor

Desenvolvido por **[João Dev]**
💼 [LinkedIn](https://linkedin.com/in/seu-perfil)
💻 [GitHub](https://github.com/seu-usuario)
