import type { Pair } from "./strings";

/** Every line here comes from the code of Nesos. When the code changes, change it too. */
export type Fact = { name: Pair; when: Pair; text: Pair };

export const leaves: Fact[] = [
  { name: ["Lyrics", "Les paroles"], when: ["On from the start", "Actif dès le départ"], text: [
    "The title, artist, album and length of what is playing go to [lrclib.net](https://lrclib.net), a free lyrics library. That includes a video in your browser when it gives a title and an artist. To stop it, turn off **Show synced lyrics** in Settings › Now Playing.",
    "Le titre, l'artiste, l'album et la durée de ce qui est en lecture vont à [lrclib.net](https://lrclib.net), une bibliothèque de paroles gratuite. C'est aussi le cas d'une vidéo dans ton navigateur, si elle donne un titre et un artiste. Pour l'arrêter, désactive **Afficher les paroles synchronisées** dans Réglages › Lecture en cours."] },
  { name: ["Updates", "Les mises à jour"], when: ["On from the start, once a day", "Actif dès le départ, une fois par jour"], text: [
    "Nesos asks GitHub for the list of versions, and downloads one only when you click. To stop it, turn off **Check every day** in Settings › Updates.",
    "Nesos demande à GitHub la liste des versions, et n'en télécharge une que si tu cliques. Pour l'arrêter, désactive **Vérifier chaque jour** dans Réglages › Mises à jour."] },
  { name: ["The widget list", "La liste des widgets"], when: ["When you open the widget settings", "Quand tu ouvres les réglages des widgets"], text: [
    "The list, and the code of the widgets you look at, come from GitHub.",
    "La liste, et le code des widgets que tu regardes, viennent de GitHub."] },
  { name: ["The widgets you install", "Les widgets que tu installes"], when: ["Only if you install some", "Seulement si tu en installes"], text: [
    "A widget is a script, and it can contact a service: the weather one asks open-meteo.com, for example. The page of each widget in the gallery names the sites it contacts, and you can read its code before you install it. Since version 0.15.0, a widget can show images: Nesos downloads them itself, only from the sites the widget names.",
    "Un widget est un script, et il peut contacter un service : celui de la météo demande à open-meteo.com, par exemple. La page de chaque widget de la galerie nomme les sites qu'il contacte, et tu peux lire son code avant de l'installer. Depuis la version 0.15.0, un widget peut afficher des images : Nesos les télécharge lui-même, seulement depuis les sites que nomme le widget."] },
  { name: ["GitHub Actions", "GitHub Actions"], when: ["Off until you turn it on", "Inactif tant que tu ne l'actives pas"], text: [
    "Nesos asks for your repositories and their builds through `gh`, GitHub's own command. It uses the account you signed in with there, and Nesos never reads its key.",
    "Nesos demande tes dépôts et leurs builds à travers `gh`, la commande de GitHub. Elle utilise le compte que tu y as connecté, et Nesos ne lit jamais sa clé."] },
];

export const permissions: Fact[] = [
  { name: ["Full Disk Access", "Accès complet au disque"], when: ["Messages, Focus", "Messages, Concentration"], text: [
    "macOS has no smaller permission for this. Nesos uses it to read two things: the notifications macOS keeps, to show new messages, and the state of your Focus. It opens the notifications without being able to change them, and does not keep a copy.",
    "macOS n'a pas d'autorisation plus petite pour ça. Nesos s'en sert pour lire deux choses : les notifications que garde macOS, pour afficher les nouveaux messages, et l'état de ta concentration. Il ouvre les notifications sans pouvoir les modifier, et n'en garde pas de copie."] },
  { name: ["Accessibility", "Accessibilité"], when: ["Volume and brightness keys, calls, screen recording, cleaning mode", "Touches de volume et de luminosité, appels, enregistrement d'écran, mode nettoyage"], text: [
    "To catch the volume and brightness keys, to press the mute button of your call app, and to stop a screen recording when you click the button for it. Nesos does not receive what you type. The one exception is cleaning mode, which blocks every key and click for as long as it lasts, and keeps none of them.",
    "Pour capter les touches de volume et de luminosité, pour appuyer sur le bouton muet de ton app d'appel, et pour arrêter un enregistrement d'écran quand tu cliques sur le bouton prévu. Nesos ne reçoit pas ce que tu tapes. La seule exception est le mode nettoyage, qui bloque toutes les touches et tous les clics tant qu'il dure, et n'en garde aucun."] },
  { name: ["Bluetooth", "Bluetooth"], when: ["Bluetooth", "Bluetooth"], text: [
    "To show your headphones and other devices when they connect, with their battery.",
    "Pour afficher ton casque et tes autres appareils quand ils se connectent, avec leur batterie."] },
  { name: ["Calendars", "Calendriers"], when: ["Calendar", "Calendrier"], text: [
    "To show your next event and its Join button. macOS only offers full access, but Nesos changes nothing in it.",
    "Pour afficher ton prochain rendez-vous et son bouton pour rejoindre l'appel. macOS ne propose que l'accès complet, mais Nesos n'y change rien."] },
  { name: ["Location", "Localisation"], when: ["Wi-Fi & VPN", "Wi-Fi et VPN"], text: [
    "macOS gives the name of your Wi-Fi network only to apps allowed to use Location. Nesos reads the name, not where you are.",
    "macOS ne donne le nom de ton réseau Wi-Fi qu'aux apps autorisées à utiliser la localisation. Nesos lit le nom, pas l'endroit où tu es."] },
  { name: ["Camera", "Caméra"], when: ["Mirror", "Miroir"], text: [
    "To show you in the mirror. The camera is on only while you look, and nothing is recorded.",
    "Pour te montrer dans le miroir. La caméra n'est allumée que pendant que tu regardes, et rien n'est enregistré."] },
  { name: ["Microphone", "Micro"], when: ["Teleprompter", "Téléprompteur"], text: [
    "To move your text while you speak, if you choose that. Nesos reads how loud it is, not what you say, and records nothing.",
    "Pour faire avancer ton texte pendant que tu parles, si tu le choisis. Nesos lit le niveau du son, pas ce que tu dis, et n'enregistre rien."] },
  { name: ["System audio", "Son du système"], when: ["App Volume", "Volume par app"], text: [
    "To change the volume of one app, its sound goes through Nesos and straight back to your speakers. Nothing is recorded.",
    "Pour changer le volume d'une app, son audio passe par Nesos puis repart aussitôt vers tes enceintes. Rien n'est enregistré."] },
  { name: ["Control of other apps", "Contrôle d'autres apps"], when: ["Now Playing, Claude Code, Codex", "Lecture en cours, Claude Code, Codex"], text: [
    "To add a track to your favourites or a playlist in Music, and to bring back the right tab of your terminal.",
    "Pour ajouter un morceau à tes favoris ou à une playlist dans Musique, et pour retrouver le bon onglet de ton terminal."] },
];

export const kept: Fact[] = [
  { name: ["Your settings", "Tes réglages"], when: ["In the preferences of Nesos", "Dans les préférences de Nesos"], text: [
    "Your choices, the texts you pinned in the clipboard and the text of the teleprompter. They are not encrypted, so don't pin a password.",
    "Tes choix, les textes que tu as épinglés dans le presse-papiers et le texte du téléprompteur. Ils ne sont pas chiffrés, donc n'épingle pas de mot de passe."] },
  { name: ["The clipboard", "Le presse-papiers"], when: ["In memory only", "En mémoire seulement"], text: [
    "What you copy is forgotten when Nesos quits, except what you pinned. What password managers mark as secret is never listed.",
    "Ce que tu copies est oublié quand Nesos se ferme, sauf ce que tu as épinglé. Ce que les gestionnaires de mots de passe marquent comme secret n'apparaît jamais."] },
  { name: ["The keys of your widgets", "Les clés de tes widgets"], when: ["In the keychain of macOS", "Dans le trousseau de macOS"], text: [
    "The keys and passwords a widget asks for never go to the preferences.",
    "Les clés et mots de passe que demande un widget ne vont jamais dans les préférences."] },
  { name: ["What you listen to", "Ce que tu écoutes"], when: ["In memory only", "En mémoire seulement"], text: [
    "Lyrics are forgotten when Nesos quits. Before version 0.11.8, macOS kept a copy of them with the titles: the update erases it.",
    "Les paroles sont oubliées quand Nesos se ferme. Avant la version 0.11.8, macOS en gardait une copie avec les titres : la mise à jour l'efface."] },
];
