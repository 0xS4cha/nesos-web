import type { GuideId } from "./guide-names";
import type { Scene } from "./lib/island";
import type { Pair } from "./strings";

export type Table = { head: Pair[]; rows: Pair[][] };
type Guide = { scene: Scene; heading: Pair; description: Pair; lead: Pair; sections: { title: Pair; text: Pair[]; table?: Table }[] };

/** The day the facts about other apps were last read on their own sites. Change it, and guideChecked in strings.ts, only after reading them again. */
export const checkedOn = "2026-12-28";

const same = (text: string): Pair => [text, text];

export const contents: Record<GuideId, Guide> = {
  "notchnook-alternative": {
    scene: "player",
    heading: ["A free alternative to NotchNook.", "Une alternative gratuite à NotchNook."],
    description: ["Nesos, NotchNook, Alcove and Boring Notch compared: price, macOS version, Intel support, and which one to choose for your Mac.", "Nesos, NotchNook, Alcove et Boring Notch comparés : prix, version de macOS, Mac Intel, et lequel choisir pour ton Mac."],
    lead: ["Nesos turns the notch of your Mac into a Dynamic Island. It is free and open source. We make it, so this page also says when another app suits you better.", "Nesos transforme l'encoche de ton Mac en Dynamic Island. Il est gratuit et open source. C'est nous qui le créons, alors cette page dit aussi quand une autre app te va mieux."],
    sections: [
      {
        title: ["The four apps side by side", "Les quatre apps côte à côte"],
        text: [["Prices and requirements come from the site of each app. They can change, so check them before you buy.", "Les prix et la configuration viennent du site de chaque app. Ils peuvent changer : vérifie avant d'acheter."]],
        table: {
          head: [["", ""], same("Nesos"), same("NotchNook"), same("Alcove"), same("Boring Notch")],
          rows: [
            [["Price", "Prix"], ["Free", "Gratuit"], ["Classic: €10, or €2 a month. Pro: €19 (€15 until December 31), or €3 a month", "Classic : 10 €, ou 2 € par mois. Pro : 19 € (15 € jusqu'au 31 décembre), ou 3 € par mois"], ["$12.99, paid once", "12,99 $, en une fois"], ["Free", "Gratuit"]],
            [["Free trial", "Essai gratuit"], ["Not needed", "Pas besoin"], ["48 hours", "48 heures"], ["72 hours", "72 heures"], ["Not needed", "Pas besoin"]],
            [["Open source", "Open source"], ["Yes, GPL-3.0", "Oui, GPL-3.0"], ["Not mentioned", "Non précisé"], ["Not mentioned", "Non précisé"], ["Yes, GPL-3.0", "Oui, GPL-3.0"]],
            [["macOS", "macOS"], ["14 or later", "14 ou plus récent"], ["14.6 or later", "14.6 ou plus récent"], ["15 or later", "15 ou plus récent"], ["14 or later", "14 ou plus récent"]],
            [["Intel Mac", "Mac Intel"], ["Yes, in beta", "Oui, en bêta"], ["Classic only", "Classic seulement"], ["Not mentioned", "Non précisé"], ["Yes", "Oui"]],
            [["Mac without a notch", "Mac sans encoche"], ["Yes", "Oui"], ["Yes", "Oui"], ["Not mentioned", "Non précisé"], ["Not mentioned", "Non précisé"]],
          ],
        },
      },
      {
        title: ["Choose Nesos if you want everything for free", "Choisis Nesos si tu veux tout, gratuitement"],
        text: [
          ["There is no paid version and no account. You get music with synced lyrics, calls with a mute button, messages, timers, downloads, a file shelf, clipboard history, a card on the lock screen, and widgets made by the community.", "Il n'y a ni version payante ni compte. Tu as la musique avec les paroles synchronisées, les appels avec un bouton pour couper le micro, les messages, les minuteurs, les téléchargements, une étagère à fichiers, l'historique du presse-papiers, une carte sur l'écran verrouillé et des widgets créés par la communauté."],
          ["Two things to know first. Nesos is young: its first public version dates from December 2026. And Apple has not notarized it yet, so macOS blocks the first launch until you allow it in System Settings.", "Deux choses à savoir avant. Nesos est jeune : sa première version publique date de décembre 2026. Et Apple ne l'a pas encore notarisé, donc macOS bloque le premier lancement jusqu'à ce que tu l'autorises dans Réglages Système."],
        ],
      },
      {
        title: ["Choose another one if…", "Choisis-en une autre si…"],
        text: [
          ["**You have an Intel Mac and don't want a beta.** Nesos has run on Intel only since version 0.21.0. [Boring Notch](https://github.com/TheBoredTeam/boring.notch), which is free, and NotchNook Classic support it too.", "**Tu as un Mac Intel et tu ne veux pas d'une bêta.** Nesos ne tourne sur Intel que depuis la version 0.21.0. [Boring Notch](https://github.com/TheBoredTeam/boring.notch), qui est gratuit, et NotchNook Classic le prennent aussi en charge."],
          ["**You want to convert documents and videos from the notch.** [NotchNook Pro](https://lo.cafe/notchnook) has a file converter for that. Nesos only converts and compresses pictures, and zips files.", "**Tu veux convertir des documents et des vidéos depuis l'encoche.** [NotchNook Pro](https://lo.cafe/notchnook) a un convertisseur pour ça. Nesos convertit et allège seulement les images, et compresse les fichiers."],
          ["**You would rather pay once for a commercial app.** [Alcove](https://tryalcove.com) is a one-time purchase, with updates included and a refund within 14 days.", "**Tu préfères payer une fois pour une app commerciale.** [Alcove](https://tryalcove.com) s'achète en une fois, avec les mises à jour comprises et un remboursement possible sous 14 jours."],
        ],
      },
    ],
  },
  "mac-without-notch": {
    scene: "timer",
    heading: ["A Dynamic Island on a Mac without a notch.", "Une Dynamic Island sur un Mac sans encoche."],
    description: ["iMac, Mac mini, Mac Studio or external display: Nesos shows a free Dynamic Island under the menu bar, even without a notch.", "iMac, Mac mini, Mac Studio ou écran externe : Nesos affiche une Dynamic Island gratuite sous la barre des menus, même sans encoche."],
    lead: ["You don't need a notch. On an iMac, a Mac mini, a Mac Studio or an external display, Nesos floats under the menu bar and does the same things.", "Pas besoin d'encoche. Sur un iMac, un Mac mini, un Mac Studio ou un écran externe, Nesos flotte sous la barre des menus et fait les mêmes choses."],
    sections: [
      {
        title: ["What changes without a notch", "Ce qui change sans encoche"],
        text: [
          ["On a MacBook with a notch, the island is attached to it and takes its size. Elsewhere, it is a black shape of its own at the top of the screen, just under the menu bar.", "Sur un MacBook à encoche, l'île y est attachée et prend sa taille. Ailleurs, c'est une forme noire à part, en haut de l'écran, juste sous la barre des menus."],
          ["The rest is the same: rest the pointer on it for a glance, stay to open it, and swipe to change page.", "Le reste est pareil : pose le pointeur dessus pour un aperçu, reste pour l'ouvrir, et balaie pour changer de page."],
        ],
      },
      {
        title: ["With a MacBook and an external display", "Avec un MacBook et un écran externe"],
        text: [
          ["In Settings › Appearance, you choose which display shows the island.", "Dans Réglages › Apparence, tu choisis l'écran qui affiche l'île."],
          ["A profile can also turn on by itself when you plug in a display, with its own features and pages.", "Un profil peut aussi s'activer tout seul quand tu branches un écran, avec ses propres fonctions et pages."],
        ],
      },
      {
        title: ["Which Macs work", "Quels Mac sont compatibles"],
        text: [
          ["Nesos needs macOS 14 or later. It runs on Apple silicon, so an M1 chip or newer, and on Intel Macs since version 0.21.0. Intel support is in beta: [tell us](https://github.com/0xS4cha/nesos/issues/new/choose) if something goes wrong.", "Nesos demande macOS 14 ou plus récent. Il tourne sur les puces Apple, donc M1 ou plus récentes, et sur les Mac Intel depuis la version 0.21.0. Le support d'Intel est en bêta : [dis-le-nous](https://github.com/0xS4cha/nesos/issues/new/choose) si quelque chose ne va pas."],
        ],
      },
    ],
  },
  "macbook-notch": {
    scene: "event",
    heading: ["What the MacBook notch is for, and how to use it.", "À quoi sert l'encoche du MacBook, et comment l'utiliser."],
    description: ["The MacBook notch holds the camera, and macOS does little else with it. Here is why it exists and what an app can show around it.", "L'encoche du MacBook loge la caméra, et macOS n'en fait presque rien d'autre. Voici pourquoi elle existe et ce qu'une app peut y afficher."],
    lead: ["The notch holds the camera. It lets the screen go higher, with the menu bar on both sides. macOS does little else with it, but an app can.", "L'encoche loge la caméra. Elle permet à l'écran de monter plus haut, avec la barre des menus de chaque côté. macOS n'en fait presque rien d'autre, mais une app peut s'en servir."],
    sections: [
      {
        title: ["Which MacBooks have one", "Quels MacBook en ont une"],
        text: [
          ["It arrived with the 14 and 16-inch MacBook Pro of 2021, then the MacBook Air with the M2 chip in 2022. It does not hold Face ID: a Mac unlocks with Touch ID, a password or an Apple Watch.", "Elle est arrivée avec les MacBook Pro 14 et 16 pouces de 2021, puis le MacBook Air à puce M2 en 2022. Elle ne contient pas Face ID : un Mac se déverrouille avec Touch ID, un mot de passe ou une Apple Watch."],
        ],
      },
      {
        title: ["What you can put around it", "Ce que tu peux mettre autour"],
        text: [
          ["The idea comes from the Dynamic Island of the iPhone: the black shape grows when there is something to show, then shrinks again. With Nesos, which is free, it can show:", "L'idée vient de la Dynamic Island de l'iPhone : la forme noire grandit quand il y a quelque chose à montrer, puis rétrécit. Avec Nesos, qui est gratuit, elle peut afficher :"],
          ["**Music**, with controls and synced lyrics.", "**La musique**, avec les commandes et les paroles synchronisées."],
          ["**Meetings and calls**, with a button to join and one to mute yourself.", "**Les réunions et les appels**, avec un bouton pour rejoindre et un pour couper ton micro."],
          ["**Timers and downloads**, with their progress in a ring.", "**Les minuteurs et les téléchargements**, avec leur progression dans un anneau."],
          ["**Files**: drop them on the notch to keep them at hand, then drag them out.", "**Les fichiers** : dépose-les sur l'encoche pour les garder sous la main, puis ressors-les."],
          ["**Volume and brightness**, in place of the macOS indicator.", "**Le volume et la luminosité**, à la place de l'indicateur de macOS."],
        ],
      },
      {
        title: ["If you would rather not see it", "Si tu préfères ne pas la voir"],
        text: [
          ["A black wallpaper, or one that is black at the top, makes the notch blend into the menu bar.", "Avec un fond d'écran noir, ou noir en haut, l'encoche disparaît dans la barre des menus."],
        ],
      },
    ],
  },
  "claude-code-notch": {
    scene: "ask",
    heading: ["Answer Claude Code and Codex from the notch.", "Réponds à Claude Code et Codex depuis l'encoche."],
    description: ["See when Claude Code or Codex waits for you, and allow or deny from your Mac's notch. Free, open source, and it stays on your Mac.", "Vois quand Claude Code ou Codex t'attend, et autorise ou refuse depuis l'encoche de ton Mac. Gratuit, open source, et tout reste sur ton Mac."],
    lead: ["Your agent stops to ask for a permission while you are in another window. Nesos shows the question in the notch, and you answer it there.", "Ton agent s'arrête pour demander une autorisation pendant que tu es dans une autre fenêtre. Nesos affiche la question dans l'encoche, et tu y réponds."],
    sections: [
      {
        title: ["What you see", "Ce que tu vois"],
        text: [
          ["**The question**, with the full command or the lines a change adds and removes. Click Allow or Deny, or press ⌃⌥⌘↩ and ⌃⌥⌘⌫.", "**La question**, avec la commande complète ou les lignes ajoutées et retirées. Clique sur Autoriser ou Refuser, ou utilise ⌃⌥⌘↩ et ⌃⌥⌘⌫."],
          ["**Your sessions**, those waiting for you first, with how long each has been working. A click brings back its terminal. In Terminal and iTerm2, the right tab is selected.", "**Tes sessions**, celles qui t'attendent en premier, avec leur temps de travail. Un clic ramène leur terminal. Dans Terminal et iTerm2, le bon onglet est sélectionné."],
          ["**Choices from Claude Code**, as buttons. Its plans show in the island, and you approve them in the terminal. With Codex, choices and plans stay in Codex.", "**Les choix de Claude Code**, sous forme de boutons. Ses plans s'affichent dans l'île, et tu les approuves dans le terminal. Avec Codex, les choix et les plans restent dans Codex."],
        ],
      },
      {
        title: ["Set it up", "L'installer"],
        text: [
          ["Install Nesos, open Settings › Tools, turn on Claude Code or Codex and click **Connect…**. Nesos adds its hooks to the settings of the agent and keeps a copy of the old file. Then start a new session. Codex also asks you to trust the hooks.", "Installe Nesos, ouvre Réglages › Outils, active Claude Code ou Codex et clique sur **Connecter…**. Nesos ajoute ses hooks aux réglages de l'agent et garde une copie de l'ancien fichier. Lance ensuite une nouvelle session. Codex te demande aussi d'approuver les hooks."],
        ],
      },
      {
        title: ["What keeps you safe", "Ce qui te protège"],
        text: [
          ["The command you approve is never shortened. Clicks in the first 0.7 seconds don't count, and neither does anything while the Mac is locked. Nesos sends none of it anywhere.", "La commande que tu approuves n'est jamais raccourcie. Les clics des premières 0,7 seconde ne comptent pas, ni rien de ce qui arrive quand le Mac est verrouillé. Nesos n'envoie rien de tout ça ailleurs."],
          ["The details are in the guides for [Claude Code](https://github.com/0xS4cha/nesos/blob/main/docs/claude-code.md) and [Codex](https://github.com/0xS4cha/nesos/blob/main/docs/codex.md). Nesos is an independent project, not made by Anthropic or OpenAI.", "Les détails sont dans les guides, en anglais, pour [Claude Code](https://github.com/0xS4cha/nesos/blob/main/docs/claude-code.md) et [Codex](https://github.com/0xS4cha/nesos/blob/main/docs/codex.md). Nesos est un projet indépendant, qui ne vient ni d'Anthropic ni d'OpenAI."],
        ],
      },
    ],
  },
};
