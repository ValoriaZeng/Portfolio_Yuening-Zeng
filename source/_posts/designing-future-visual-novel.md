---
title: "Designing Future | Visual Novel Game in Unity"
date: 2026-12-24 16:00:00
section: project
project: A Courtroom Game about Gene Editing
period: Dec 2025
start: "2025-12"
status: Playable
highlight: [four endings] # gold in the excerpt on the home page
categories:
  - Programming
tags:
  - C#
  - Unity
excerpt: My essay on gene editing, turned into a small Unity game in C#. The player is on trial, and the choices lead to four endings.
---

**A Courtroom Game about Gene Editing** | University of Illinois, RHET 105 | Dec 2025

This one is not a rocket. The final project of my writing course was to turn an essay I had written into a different and more playful form. I chose a game because I enjoy games, and because something interactive draws people in more than a page of text.

The essay was about gene editing, so the game is a trial. You play the scientist in the dock and argue with a judge, a prosecutor, and a defense attorney about ethics, disability, and unequal access. I made the game on my own.

## Highlights

- **Branching story.** 48 scenes and four decisions lead to one of **four endings**.
- **Scoring.** Choices add points for **logic**, **ethics**, or **compassion**. The highest score decides the ending, and a tie gives a balanced one.
- **Personal.** Your name appears in the dialogue, and the game shows your last score when you come back.
- **Windows and macOS.** Both builds are on GitHub.

## How it works

One **C#** script of about 830 lines drives the game in **Unity**. The story is a graph: every scene is an entry in a dictionary, with its speaker, text, portrait, and next scene.

```csharp
public class ChoiceData
{
    public string text;
    public string nextSceneKey;
    public PlayerPoints points;
}

public class SceneData
{
    public string characterName;
    public string dialogueText;
    public string portraitKey;
    public string nextSceneKey;
    public ChoiceData[] choices;
}
```

The choice buttons are generated from the data of each scene, so a new branch only needs new entries in the dictionary.

## Play it

The downloads, instructions, and [C# script](https://github.com/ValoriaZeng/Rhet105_Genre_Remix/blob/main/DialogueManager.cs) are in the [GitHub repository](https://github.com/ValoriaZeng/Rhet105_Genre_Remix), along with an earlier browser prototype in HTML.
