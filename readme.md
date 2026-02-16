# Upute za pokretanje testova

### 1. Test *search_bar_test.spec.js*

* **Framework:** Playwright 1.56.1
* **Upute za pokretanje:**
    1. Otvori dokument u Visual Studio Code-u.
    2. Otvori Terminal.
    3. U terminal upiši naredbu *npx playwright test search_bar_test.spec.js*
* Ovim testom provjerava se funkcionalnost tražilice. Provjerava se je li pojam koji se pretražuje vidljiv u headingu. Test osigurava korisniku pretraživanje stranice.

---

### 2. Test *home_button_test.spec.js*

* **Framework:** Playwright 1.56.1
* **Upute za pokretanje:**
    1. Otvori dokument u Visual Studio Code-u.
    2. Otvori terminal.
    3. Za pokretanje svih testova u dokumentu upiši naredbu *npx playwright test home_button_test.spec.js*  
    Za pokretanje određenog testa upiši naredbu *npx playwright test --grep "treba preusmjeriti s Login forme na početnu stranicu"* ili *npx playwright test --grep "treba preusmjeriti s Register forme na početnu stranicu"*
* Ovim testom provjerava se funkcionalnost gumba za vraćanje na početnu stranicu (Home page button). Provjerava se je li korisnik preusmjeren na početnu stranicu te je li vidljiv tekst "We are celebrating the vastness of life.". Test osigurava korisniku jednostavniju navigaciju stranicom.

---

### 3. Test *navigation_test.spec.js*

* **Framework:** Playwright 1.56.1
* **Upute za pokretanje:**
    1. Otvori dokument u Visual Studio Code-u.
    2. Otvori terminal.
    3. Za pokretanje svih testova u dokumentu upiši naredbu *npx playwright test navigation_test.spec.js*  
    Za pokretanje određenog testa upiši naredbu *npx playwright test --grep "treba otvoriti Login formu"* ili *npx playwright test --grep "treba otvoriti Register formu"*
* Ovim testom provjerava se navigacija stranicom do Login ili Register forme. Provjerava se jesu li heading i forma vidljivi. Test osigurava korisniku jednostavnu navigaciju stranicom.

---

### 4. Test *login_test.spec.js*

* **Framework:** Playwright 1.56.1
* **Napomena:**
    1. Potrebno je stvoriti *.env* datoteku unutar root mape koja sadrži varijable EMAIL i PASSWORD.
    2. Prilikom pokretanja testova obratiti pozornost na č, ć, đ, š i ž.
* **Upute za pokretanje:**
    1. Otvori dokument u Visual Studio Code-u.
    2. Otvori terminal.
    3. Za pokretanje svih testova u dokumentu upiši naredbu *npx playwright test login_test.spec.js*  
    Za pokretanje određenog testa upiši naredbu *npx playwright test --grep "treba uspješno prijaviti korisnika na korisnički račun"* ili *npx playwright test --grep "treba javiti grešku zbog unošenja netočnih podataka"*
* Ovim testom provjerava se uspješno ili neuspješno prijavljivanje na korisnički račun. Provjerava se jesu li prikazane prikladne *error* poruke. Test osigurava korisniku korištenje stranice preko vlastitog korisničkog računa.

---



