# Session User Requests - Super Timer Project

## Date: 2025-09-20

---

## Request 1

```
Create a component called Clock, showing the current hour and minutes.
Put it in the appropriate folder.
Replace the page.tsx content with this Clock component.
```

---

## Request 2

```
Display the seconds too, inside the clock component.
```

---

## Request 3

```
Display the seconds with a lower font size, for design purposes.
```

---

## Request 4

```
create a context, called AlarmContext.
It will contain only one property, being "AlarmTime", that will be a datetime.
Wraps the page content with this context.
Create a component call AlarmConfigurator, that is an input.
This input allow the user to select a time (hours and minutes), and will update the AlarmContext's property AlarmTime when the value changes.
```

---

## Request 5

```
Make the Clock component use only the space it needs, not the whole page.
```

---

## Request 6

```
Inside the Clock component, check the AlarmTime value from the AlarmContext.
If the current hour and minutes equal the hour and minutes from the AlarmTime value, trigger a function called "Ring", that will play a CSS animation for 10seconds.
This animation will turn the make the clock text twinkle, pulse, and go red.
```

---

## Request 7

```
In the ring function, also play the sound AlarmSound, located in the assets folder.
```

---

## Request 8

```
in the ring function, stop playing the alarmSound after 10 seconds.
```

---

## Request 9

```
Translate all the english displayed text with french translations.
```

---

## Request 10

```
fix the check line 27, to also require that current seconds are equal to zeto
```

---

## Request 11

```
Exporte tous les prompts utilisés pendant cette session dans un fichier pdf, à la racine du repo.
```

---

## Request 12

```
Conserve uniquement les User Request dans ce fichier, nettoie le reste.
```
