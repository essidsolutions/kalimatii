import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { Pressable, SafeAreaView, StyleSheet, Text, View } from "react-native";
import {
  aacMessages,
  comprehensionChoices,
  comprehensionPrompt,
  demoVocabulary,
  evaluateComprehensionChoice,
  getHomeMessages,
  getLocaleDirection,
  localeRegistry,
  joinSentence,
  sentenceCards,
  storyChoices,
  storyScenes,
  moveRoutineStep,
  predefinedRoutineSteps,
  type LocaleId
} from "@kalimatii/shared";

export default function App() {
  const [locale, setLocale] = useState<LocaleId>("en");
  const [communicationOpen, setCommunicationOpen] = useState(false);
  const [adultOpen, setAdultOpen] = useState(false);
  const [vocabularyOpen, setVocabularyOpen] = useState(false);
  const [comprehensionOpen, setComprehensionOpen] = useState(false);
  const [comprehensionFeedback, setComprehensionFeedback] = useState("");
  const [sentenceOpen, setSentenceOpen] = useState(false);
  const [sentenceWords, setSentenceWords] = useState<string[]>([]);
  const [aacOutput, setAacOutput] = useState("");
  const [storyOpen, setStoryOpen] = useState(false);
  const [routineOpen, setRoutineOpen] = useState(false);
  const [routineIds, setRoutineIds] = useState<string[]>([]);
  const messages = getHomeMessages(locale);
  const dir = getLocaleDirection(locale);

  return (
    <SafeAreaView style={styles.container}>
      <View style={[styles.card, { direction: dir }]}>
        <Text style={styles.title}>{messages.title}</Text>
        <Text style={[styles.subtitle, { textAlign: dir === "rtl" ? "right" : "left" }]}>
          {messages.wordmark}
        </Text>
        <View style={styles.actions}>
          <Pressable
            accessibilityRole="button"
            style={styles.actionButton}
            onPress={() => setCommunicationOpen(false)}
          >
            <Text style={styles.actionText}>{messages.home}</Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            style={styles.actionButton}
            onPress={() => setCommunicationOpen(false)}
          >
            <Text style={styles.actionText}>{messages.back}</Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            accessibilityState={{ expanded: communicationOpen }}
            style={styles.actionButton}
            onPress={() => setCommunicationOpen((open) => !open)}
          >
            <Text style={styles.actionText}>{messages.communication}</Text>
          </Pressable>
        </View>
        {communicationOpen ? (
          <View style={styles.communicationPanel} accessibilityRole="alert">
            <Text style={styles.heading}>{aacOutput || messages.help}</Text>
            {aacMessages.map((message) => (
              <Pressable
                key={message.id}
                accessibilityRole="button"
                style={styles.localeButton}
                onPress={() => setAacOutput(message.label[locale])}
              >
                <Text style={styles.locale}>{message.symbol} {message.label[locale]}</Text>
              </Pressable>
            ))}
            <Pressable
              accessibilityRole="button"
              style={styles.actionButton}
              onPress={() => setAacOutput("")}
            >
              <Text style={styles.actionText}>Clear</Text>
            </Pressable>
          </View>
        ) : null}
        <Text style={styles.heading}>{messages.childHeading}</Text>
        {["Vocabulary", "Comprehension", "Sentence builder", "Communication board", "Stories", "Routines"].map((tile) => (
          tile === "Vocabulary" ? (
            <Pressable
              key={tile}
              accessibilityRole="button"
              onPress={() => setVocabularyOpen((open) => !open)}
              style={styles.tile}
            >
              <Text style={styles.tileTitle}>{tile}</Text>
              <Text style={styles.tileStatus}>{messages.future}</Text>
            </Pressable>
          ) : tile === "Comprehension" ? (
            <Pressable
              key={tile}
              accessibilityRole="button"
              onPress={() => setComprehensionOpen((open) => !open)}
              style={styles.tile}
            >
              <Text style={styles.tileTitle}>{tile}</Text>
              <Text style={styles.tileStatus}>{messages.future}</Text>
            </Pressable>
          ) : tile === "Sentence builder" ? (
            <Pressable
              key={tile}
              accessibilityRole="button"
              onPress={() => setSentenceOpen((open) => !open)}
              style={styles.tile}
            >
              <Text style={styles.tileTitle}>{tile}</Text>
              <Text style={styles.tileStatus}>{messages.future}</Text>
            </Pressable>
          ) : tile === "Stories" ? (
            <Pressable
              key={tile}
              accessibilityRole="button"
              onPress={() => setStoryOpen((open) => !open)}
              style={styles.tile}
            >
              <Text style={styles.tileTitle}>{tile}</Text>
              <Text style={styles.tileStatus}>{messages.future}</Text>
            </Pressable>
          ) : tile === "Routines" ? (
            <Pressable
              key={tile}
              accessibilityRole="button"
              onPress={() => setRoutineOpen((open) => !open)}
              style={styles.tile}
            >
              <Text style={styles.tileTitle}>{tile}</Text>
              <Text style={styles.tileStatus}>{messages.future}</Text>
            </Pressable>
          ) : (
            <View key={tile} style={styles.tile}>
              <Text style={styles.tileTitle}>{tile}</Text>
              <Text style={styles.tileStatus}>{messages.future}</Text>
            </View>
          )
        ))}
        {vocabularyOpen ? (
          <View>
            {demoVocabulary.map((concept) => (
              <View key={concept.id} style={styles.tile}>
                <Text style={styles.tileTitle}>
                  {concept.variants[locale]}
                </Text>
                <Text style={styles.tileStatus}>Audio unavailable — text fallback</Text>
              </View>
            ))}
          </View>
        ) : null}
        {comprehensionOpen ? (
          <View style={styles.tile}>
            <Text style={styles.tileTitle}>{comprehensionPrompt[locale]}</Text>
            {comprehensionChoices.map((choice) => (
              <Pressable
                key={choice.id}
                accessibilityRole="button"
                style={styles.localeButton}
                onPress={() => setComprehensionFeedback(
                  evaluateComprehensionChoice(choice.id) === "correct"
                    ? "Complete"
                    : "Try again; skip is always available"
                )}
              >
                <Text style={styles.locale}>{choice.label[locale]}</Text>
              </Pressable>
            ))}
            <Pressable
              accessibilityRole="button"
              style={styles.localeButton}
              onPress={() => setComprehensionFeedback("Complete")}
            >
              <Text style={styles.locale}>Skip</Text>
            </Pressable>
            {comprehensionFeedback ? (
              <Text accessibilityLiveRegion="polite" style={styles.tileStatus}>
                {comprehensionFeedback}
              </Text>
            ) : null}
          </View>
        ) : null}
        {sentenceOpen ? (
          <View style={styles.tile}>
            <Text style={styles.tileTitle}>{joinSentence(sentenceWords, locale)}</Text>
            {sentenceCards.map((card) => (
              <Pressable
                key={card.id}
                accessibilityRole="button"
                style={styles.localeButton}
                onPress={() => setSentenceWords((words) => [...words, card.label[locale]])}
              >
                <Text style={styles.locale}>{card.label[locale]}</Text>
              </Pressable>
            ))}
            <View style={styles.actions}>
              <Pressable accessibilityRole="button" style={styles.actionButton} onPress={() => setSentenceWords((words) => words.slice(0, -1))}>
                <Text style={styles.actionText}>Undo</Text>
              </Pressable>
              <Pressable accessibilityRole="button" style={styles.actionButton} onPress={() => setSentenceWords([])}>
                <Text style={styles.actionText}>Clear</Text>
              </Pressable>
            </View>
          </View>
        ) : null}
        {storyOpen ? (
          <View style={styles.tile}>
            {storyScenes.map((scene) => (
              <Text key={scene.id} style={styles.tileTitle}>
                {scene.text[locale]}
              </Text>
            ))}
            {storyChoices.map((choice) => (
              <Text key={choice} style={styles.tileStatus}>{choice}</Text>
            ))}
          </View>
        ) : null}
        {routineOpen ? (
          <View style={styles.tile}>
            {routineIds.length === 0 ? <Text style={styles.tileStatus}>Empty routine</Text> : null}
            {routineIds.map((id) => {
              const step = predefinedRoutineSteps.find((item) => item.id === id)!;
              return (
                <View key={id} style={styles.localeButton}>
                  <Text style={styles.locale}>{step.symbol} {step.label[locale]}</Text>
                  <Pressable accessibilityRole="button" onPress={() => setRoutineIds((ids) => moveRoutineStep(ids, id, -1))}>
                    <Text>Move up</Text>
                  </Pressable>
                  <Pressable accessibilityRole="button" onPress={() => setRoutineIds((ids) => moveRoutineStep(ids, id, 1))}>
                    <Text>Move down</Text>
                  </Pressable>
                  <Pressable accessibilityRole="button" onPress={() => setRoutineIds((ids) => ids.filter((item) => item !== id))}>
                    <Text>Remove</Text>
                  </Pressable>
                </View>
              );
            })}
            {predefinedRoutineSteps.map((step) => (
              <Pressable
                key={step.id}
                accessibilityRole="button"
                style={styles.localeButton}
                onPress={() => setRoutineIds((ids) => [...ids, step.id])}
              >
                <Text style={styles.locale}>Add {step.label[locale]}</Text>
              </Pressable>
            ))}
            <Pressable accessibilityRole="button" style={styles.actionButton} onPress={() => setRoutineIds([])}>
              <Text style={styles.actionText}>Reset</Text>
            </Pressable>
          </View>
        ) : null}
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ expanded: adultOpen }}
          style={styles.localeButton}
          onPress={() => setAdultOpen((open) => !open)}
        >
          <Text style={styles.locale}>{messages.adultHeading}</Text>
        </Pressable>
        {adultOpen ? (
          <Text style={styles.adultText}>
            Educational information is draft and does not replace professional guidance.
          </Text>
        ) : null}
        <Text style={styles.heading}>{messages.languageHeading}</Text>
        {localeRegistry.map((locale) => (
          <Pressable
            key={locale.id}
            accessibilityRole="button"
            accessibilityLabel={`${messages.switchTo} ${locale.label}`}
            onPress={() => setLocale(locale.id)}
            style={({ pressed }) => [
              styles.localeButton,
              pressed && styles.localeButtonPressed
            ]}
          >
            <Text style={styles.locale}>
              {messages.switchTo} {locale.label}
            </Text>
          </Pressable>
        ))}
      </View>
      <StatusBar style="auto" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FAFAF7",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  card: {
    width: "100%",
    maxWidth: 520,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: "#20364B",
    backgroundColor: "#FFFFFF",
    padding: 24,
  },
  title: { color: "#20364B", fontSize: 32, fontWeight: "700" },
  subtitle: { color: "#20364B", fontSize: 22, textAlign: "right", marginTop: 12 },
  heading: { color: "#20364B", fontSize: 20, fontWeight: "700", marginTop: 20 },
  actions: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginTop: 16 },
  actionButton: {
    minHeight: 48,
    borderWidth: 2,
    borderColor: "#20364B",
    borderRadius: 12,
    paddingHorizontal: 12,
    justifyContent: "center",
  },
  actionText: { color: "#20364B", fontWeight: "700" },
  communicationPanel: {
    borderWidth: 2,
    borderColor: "#A33A38",
    borderRadius: 12,
    marginTop: 12,
    padding: 12,
  },
  tile: {
    minHeight: 72,
    borderWidth: 2,
    borderColor: "#20364B",
    borderRadius: 12,
    marginTop: 8,
    padding: 12,
  },
  tileTitle: { color: "#20364B", fontSize: 17, fontWeight: "700" },
  tileStatus: { color: "#20364B", marginTop: 4 },
  adultText: { color: "#20364B", marginTop: 8, lineHeight: 22 },
  localeButton: {
    borderWidth: 2,
    borderColor: "#20364B",
    borderRadius: 12,
    marginTop: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  localeButtonPressed: { backgroundColor: "#FAFAF7" },
  locale: { color: "#20364B", fontSize: 18 },
});
