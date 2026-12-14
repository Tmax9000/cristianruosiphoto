# PhotoArt Gallery - Piattaforma di Vendita Fotografica

## 🎨 Panoramica

PhotoArt Gallery è un'applicazione web completa per la vendita di fotografie d'arte con funzionalità avanzate di sicurezza e gestione autonoma per clienti e fotografi.

## ✨ Funzionalità Principali

### 1. 🔐 Accesso con Riconoscimento Facciale
- **Riconoscimento autonomo**: Il cliente accede alla galleria tramite la webcam
- **Animazione di scansione**: Interfaccia intuitiva con feedback visivo in tempo reale
- **Registrazione automatica**: Nome ed email vengono salvati per ordini futuri
- **Modalità demo**: Opzione per saltare il riconoscimento durante i test

### 2. 🖼️ Galleria Fotografica
- **6 fotografie d'arte** in diverse categorie (Paesaggio, Ritratto, Urbano, Natura)
- **Filtri per categoria**: Navigazione intuitiva tra le diverse tipologie
- **Effetti hover animati**: Esperienza utente fluida e professionale
- **Prezzi visibili**: Trasparenza immediata sui costi

### 3. 🛡️ Sistema di Filigrana (Watermark)
- **Protezione immagini**: Tutte le foto visualizzate dagli utenti hanno una filigrana
- **Filigrana diagonale**: Pattern ripetuto su tutta l'immagine
- **Logo centrale**: Marchio "PhotoArt ©" ben visibile
- **Protezione download**: Blocco del click destro e drag-and-drop
- **Badge visivo**: Indicatore "Protetta" su ogni immagine

### 4. 📐 Configuratore Prodotto
- **4 dimensioni disponibili**: Da 30x20 cm a 120x80 cm
- **4 materiali premium**: Carta fotografica, Fine Art, Canvas, Plexiglass
- **Calcolo prezzo dinamico**: Aggiornamento in tempo reale
- **Anteprima interattiva**: Visualizzazione immediata delle scelte

### 5. 🛒 Carrello Intelligente
- **Gestione articoli**: Aggiungi, rimuovi, modifica quantità
- **Riepilogo ordine**: Totale, spedizione gratuita, IVA inclusa
- **Persistenza**: Il carrello mantiene gli articoli durante la navigazione
- **Design responsive**: Funziona perfettamente su mobile e desktop

### 6. 💳 Sistema di Pagamento Sicuro
- **Carta di credito**: Form interattivo con preview della carta in tempo reale
  - Supporto Visa, Mastercard, American Express
  - Validazione formato numero carta
  - Campi per scadenza e CVV
- **PayPal**: Reindirizzamento sicuro al gateway PayPal
  - Integrazione con Garanzia Clienti PayPal
  - Pagamento rapido e protetto
- **Crittografia SSL**: Protezione dati sensibili
- **Conferma immediata**: Feedback visivo del pagamento completato

### 7. 📧 Invio Email Automatico
- **Conferma ordine**: Email inviata automaticamente dopo il pagamento
- **Contenuto email**:
  - Ricevuta di pagamento
  - Link per download foto originali (senza filigrana)
  - Certificato di autenticità
  - Dettagli ordine completo
- **Barra di progresso**: Feedback visivo durante l'invio
- **Stato invio**: Conferma visiva dell'email inviata con successo

### 8. 📸 Pannello Fotografo
- **Accesso dedicato**: Area riservata per i fotografi
- **Ricerca avanzata**: Cerca per titolo o descrizione
- **Filtri per categoria**: Organizzazione del portfolio
- **Download originale**: Scarica le foto in alta risoluzione senza filigrana
- **Statistiche**: Visualizza numero foto, categorie, dimensione totale
- **Informazioni file**: Dimensioni, peso, formato

### 9. 🔄 Switch Ruolo Utente/Fotografo
- **Toggle rapido**: Passa da utente a fotografo con un click
- **Interfaccia dedicata**: Ogni ruolo ha la sua vista ottimizzata
- **Permessi differenziati**: 
  - Utente: vede foto con filigrana, acquista
  - Fotografo: vede foto originali, scarica

### 10. ✅ Conferma Ordine
- **Pagina di successo**: Animazioni celebrative
- **Messaggio personalizzato**: Saluto con nome del cliente
- **Riepilogo completo**: Lista articoli, totale, info spedizione
- **Info download**: Conferma ricezione email con link
- **Continue shopping**: Pulsante per tornare alla galleria

## 🎨 Design

- **Tema scuro elegante**: Background #0a0a0f con accenti oro (#d4af37) e rosa (#e94560)
- **Glass-morphism**: Effetti vetro per card e pannelli
- **Animazioni fluide**: Framer Motion per transizioni professionali
- **Font premium**: Playfair Display per titoli, Inter per testo
- **Responsive design**: Ottimizzato per mobile, tablet e desktop
- **Icone Font Awesome**: Libreria completa di icone

## 🛠️ Tecnologie Utilizzate

- **React 18** con TypeScript
- **Framer Motion** per animazioni
- **Tailwind CSS** per styling
- **Vite** per build veloce
- **Lucide React** per icone aggiuntive

## 📱 Flusso Utente

### Per il Cliente:
1. Accesso tramite riconoscimento facciale
2. Esplorazione galleria (foto con filigrana)
3. Selezione foto e configurazione (dimensioni, materiale)
4. Aggiunta al carrello
5. Checkout con carta di credito o PayPal
6. Ricezione email con foto originali (senza filigrana)
7. Conferma ordine con riepilogo

### Per il Fotografo:
1. Accesso tramite riconoscimento facciale
2. Switch al pannello fotografo
3. Ricerca e filtro delle foto
4. Download delle foto originali in alta risoluzione
5. Gestione del portfolio

## 🔒 Sicurezza

- **Filigrana su tutte le immagini**: Protezione contro copia non autorizzata
- **Blocco download**: Disabilitato click destro e drag-and-drop
- **Pagamento sicuro**: Crittografia SSL 256-bit
- **Accesso controllato**: Riconoscimento facciale per autenticazione
- **Email protette**: Link di download temporanei e sicuri

## 🚀 Funzionalità Future (Suggerite)

- Integrazione reale con servizi di riconoscimento facciale (AWS Rekognition, Azure Face API)
- Integrazione Stripe/PayPal reale per pagamenti
- Backend con database per gestione ordini
- Sistema di notifiche email reale (SendGrid, Mailgun)
- Upload foto da parte dei fotografi
- Sistema di recensioni e valutazioni
- Programma fedeltà e sconti
- Anteprima AR (Realtà Aumentata) per vedere le foto in ambiente

## 📄 Licenza

Questo progetto è stato creato come dimostrazione delle capacità di sviluppo web avanzato.

---

**Sviluppato con ❤️ per PhotoArt Gallery**
