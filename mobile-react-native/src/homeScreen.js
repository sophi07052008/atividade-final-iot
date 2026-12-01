import React, { useEffect, useRef, useState } from "react";
import { View, Text, Button, StyleSheet } from "react-native";
import api from "./axios/axios";

const HomeScreen = () => {
  const [stateLED, setStateLED] = useState({ value: null });
  const [luminosidade, setLuminosidade] = useState(null);
  const [mensagem, setMensagem] = useState("Sincronizando...");
  const [enviando, setEnviando] = useState(false);
  const ocupado = useRef(false);

  // Desafio final: modo automático e limite de luz
  const [modoAutomatico, setModoAutomatico] = useState(null);
  const [limiteLuz, setLimiteLuz] = useState(null);

  // Consulta os dois feeds sem sobrepor requisições
  async function atualizarDados() {
    if (ocupado.current) return;
    ocupado.current = true;

    try {
      const [respostaLED, respostaLDR] = await Promise.all([
        api.getLED(),
        api.getLuminosidade(),
      ]);
      const valorLED = String(respostaLED.data.value).trim().toLowerCase();
      const valorLDR = Number(respostaLDR.data.value);

      if (valorLED === "true" || valorLED === "false") {
        setStateLED({ value: valorLED === "true" });
      }
      if (Number.isFinite(valorLDR) && valorLDR >= 0 && valorLDR <= 100) {
        setLuminosidade(valorLDR);
      }

      // Desafio final: consulta separada para não afetar LED e luminosidade
      try {
        const [respostaModo, respostaLimite] = await Promise.all([
          api.getModo(),
          api.getLimite(),
        ]);
        const valorModo = String(respostaModo.data.value).trim().toLowerCase();
        const valorLimite = Number(respostaLimite.data.value);

        if (valorModo === "true" || valorModo === "false") {
          setModoAutomatico(valorModo === "true");
        }
        if (Number.isFinite(valorLimite) && valorLimite >= 0 && valorLimite <= 100) {
          setLimiteLuz(valorLimite);
        }
      } catch (error) {
        // Feeds do desafio ainda sem dados: considera o modo manual
        setModoAutomatico((atual) => (atual === null ? false : atual));
      }

      setMensagem("Dados sincronizados");
    } catch (error) {
      setMensagem("Não foi possível consultar os feeds.");
    } finally {
      ocupado.current = false;
    }
  }

  // Consulta imediatamente e depois a cada 3 segundos
  useEffect(() => {
    atualizarDados();
    const intervalo = setInterval(atualizarDados, 3000);
    return () => clearInterval(intervalo);
  }, []);

  // Publica um novo comando apenas quando o usuário toca no botão
  async function ledToggle() {
    if (ocupado.current || stateLED.value === null || modoAutomatico) return;
    ocupado.current = true;
    setEnviando(true);
    const novoEstado = !stateLED.value;

    try {
      await api.toggleLED({ value: String(novoEstado) });
      setStateLED({ value: novoEstado });
      setMensagem("Comando enviado");
    } catch (error) {
      setMensagem("Não foi possível enviar o comando.");
    } finally {
      ocupado.current = false;
      setEnviando(false);
    }
  }

  // Desafio final: alterna entre modo automático e manual
  async function alternarModo() {
    if (ocupado.current || modoAutomatico === null) return;
    ocupado.current = true;
    setEnviando(true);
    const novoModo = !modoAutomatico;

    try {
      await api.toggleModo({ value: String(novoModo) });
      setModoAutomatico(novoModo);
      setMensagem(novoModo ? "Modo automático ativado" : "Modo manual ativado");
    } catch (error) {
      setMensagem("Não foi possível alterar o modo.");
    } finally {
      ocupado.current = false;
      setEnviando(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Controle de iluminação IoT</Text>
      <Text style={styles.texto}>
        LED: {stateLED.value === null ? "Aguardando leitura" : stateLED.value ? "Ligado" : "Desligado"}
      </Text>
      <Text style={styles.texto}>
        Luminosidade: {luminosidade === null ? "Aguardando leitura" : `${luminosidade}%`}
      </Text>
      <Button
        title={stateLED.value ? "Desligar LED" : "Ligar LED"}
        onPress={ledToggle}
        disabled={enviando || stateLED.value === null || modoAutomatico === true}
        color="#164E82"
      />

      {/* Desafio final: modo automático */}
      <Text style={styles.texto}>
        Modo: {modoAutomatico === null ? "Aguardando leitura" : modoAutomatico ? "Automático" : "Manual"}
      </Text>
      <Text style={styles.texto}>
        Limite de luz: {limiteLuz === null ? "Aguardando leitura" : `${limiteLuz}%`}
      </Text>
      {modoAutomatico === true && (
        <Text style={styles.mensagem}>
          Modo automático ativo: o controle manual do LED está indisponível.
        </Text>
      )}
      <Button
        title={modoAutomatico ? "Voltar ao modo manual" : "Ativar modo automático"}
        onPress={alternarModo}
        disabled={enviando || modoAutomatico === null}
        color="#164E82"
      />

      <Text style={styles.mensagem}>{mensagem}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 24, gap: 16, backgroundColor: "#F4F6F9" },
  titulo: { fontSize: 24, fontWeight: "bold", color: "#172B40" },
  texto: { fontSize: 18, color: "#172B40" },
  mensagem: { fontSize: 16, color: "#334155" },
});

export default HomeScreen;
