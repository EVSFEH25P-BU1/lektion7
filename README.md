---
author: Lektion 7
date: MMMM dd, YYYY
paging: "%d / %d"
---

# Lektion 7

```javascript
res.send("God dag!");
```

## Dagens agenda

1. Frågor och repetition
2. Genomgång av övningar
3. Projektbygge med Express.js
4. Övning med handledning

---

# Fråga

Jag har lite svårt att förstå den praktiska uppgiften. Skulle du kunna ge igenom den? Och kanske även visa ett exempel på en lektion, att vi kan bygga något liknande tillsammans.

# Svar

Javisst! Vi ska bygga ett enklare projekt tillsammans idag som säkert gör det enklare att förstå!

---

# Fråga

Jag förstår att vi måste skriva koder själva i HTML, CSS och JavaScript. Men när det gäller backend, räcker det att kopiera och klistra in koder, eller är det viktigt att verkligen förstå logiken och kunna skriva dem själv?

# Svar

Det är viktigt att förstå principerna, men inte varenda detalj för de som vill fokusera på just frontend. Man måste förstå hur frontend kommunicerar med backend och hur databaser fungerar.

---

# Fråga

Kan du förklara vad => gör? Och ge ett exempel. Har svårt att förstå den

# Svar

Javisst! `=>` definierar en arrow-funktion. Den fungerar som en vanlig funktion men har annorlunda syntax.


```javascript
// Vanlig funktion:
function example() {}

// Arrow funktion:
const example = () => {};
```

---

# Fråga

När det kommer till våran praktiska uppgift senare när vi ska lämna in det, hur fungerar det? Har inte kommit så långt än men just nu måste jag ju göra POST, PUT och DELETE specifikt i Bruno. I uppgiften står det att vem som helst kan hantera produkter, undrar mest hur man löser det.

# Svar

Tanken med "vem som helst kan göra det" betyder i detta fallet att det inte behöver finnas ett inloggningssystem, inte att man ska kunna använda vad som helst utöver Bruno.

Med andra ord: man behöver inte logga in med användarnamn och lösenord för att kunna anropa API:et, det räcker att skicka requests direkt (från exempelvis Bruno).

---

# Fråga

Angående teoretiska uppgiften, är det likt den tidigare kursen där man ska sikta på 4+ meningar per fråga? 

# Svar

Ja, det är en passande nivå!
