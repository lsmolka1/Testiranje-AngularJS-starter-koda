# Bug report

### *1. Neispravnost gumba za pretraživanje*

* **Koraci za reproduciranje:** 
    1. Otvori početnu stranicu (Home page).
    2. Otvori tražilicu (Search bar).
    3. Upiši bilo koji pojam (npr. dog).
    4. Klikni na gumb tražilice.

* **Očekivani rezultati:** tražilica radi ispravno, prikazuje slike na temelju upisanog pojma, reagira na tipku Enter ili na klik gumba tražilice
* **Stvarni rezultati:** tražilica prikazuje slike na temelju upisanog pojma, reagira na tipku Enter, ali ne reagira na klik gumba tražilice

* **Preglednik:** Google Chrome
* **Operativni sustav:** Windows 10
* **Prioritet:** visoki

---

### *2. Neispravnost gumba za zatvaranje izbornika (X)*

* **Koraci za reproduciranje:**  
    1. Otvori početnu stranicu.
    2. Klikni na gumb za otvaranje izbornika (Menu).
    3. Klikni na Login.
    4. Klikni na gumb za otvaranje izbornika (Menu).
    5. Klikni na gumb za zatvaranje izbornika (X).

* **Očekivani rezultati:** gumb za zatvaranje izbornika radi ispravno, izbornik se zatvara te se prikazuje stranica koju je korisnik prethodno koristio (Login)
* **Stvarni rezultati:** gumb zatvara izbornik, ali preusmjerava korisnika na početnu stranicu (Home page)

<p align="center">
<video width="1000" controls >
  <source src="slike_i_videozapisi/bug_zatvaranje_izbornika.mp4" type="video/mp4">
</video>
</p>

* **Preglednik:** Google Chrome
* **Operativni sustav:** Windows 10
* **Prioritet:** visoki

---

### *3. Forma za registraciju prihvaća nepostojeći TLD (Top Level Domain)*

* **Koraci za reproduciranje:**
    1. Otvori početnu stranicu.
    2. Klikni na gumb za otvaranje izbornika (Menu).
    3. Klikni na Register.
    4. U polje Email unesi *primjer1@gmail.c*
    5. Unesi vrijednosti u preostala polja (Username, Password, Confirm Password).
    6. Klikni na gumb Register.

* **Očekivani rezultati:** moguće je ispuniti zadana polja, gumb Register radi ispravno, korisnik je uspješno registriran
* **Stvarni rezultati:** moguće je ispuniti zadana polja, polje Email prihvaća email adresu s nepostojećim TLD-jem (.c), gumb Register radi ispravno, korisnik je registriran

<p align="center">
<video width="1000" controls >
  <source src="slike_i_videozapisi/bug_neispravan_tld.mp4" type="video/mp4">
</video>
</p>

* **Preglednik:** Google Chrome
* **Operativni sustav:** Windows 10
* **Prioritet:** visoki

---

### *4. Javljanje greške u odjeljku Password Recovery*

* **Koraci za reproduciranje:**
    1. Otvori početnu stranicu.
    2. Klikni na gumb za otvaranje izbornika (Menu).
    3. Klikni na Login.
    4. Klikni na poveznicu *Forgot Your Password? Recover Your Password Here!*
    5. U Email polje unesi postojeću email adresu (primjer4@yahoo.com).
    6. Klikni na gumb Recover password.

* **Očekivani rezultati:** gumb Recover password radi ispravno te šalje obavijest na upisanu email adresu
* **Stvarni rezultati:** gumb Recover password ne šalje obavijest na upisanu email adresu, nego prikazuje grešku [object Object].

![Bug [object Object] u odjeljku Password Recovery](slike_i_videozapisi/prvi_bug.jpg)

* **Preglednik:** Google Chrome
* **Operativni sustav:** Windows 10
* **Prioritet:** srednji

---

### *5. Poveznice na društvene mreže nisu ispravne*

* **Koraci za reproduciranje:**
    1. Otvori početnu stranicu.
    2. Klikni na gumb za otvaranje izbornika (Menu).
    3. Klikni na Login.
    4. Klikni na bilo koji gumb za prijavljivanje preko društvenih mreža (npr. Facebook).

* **Očekivani rezultati:** gumbi za prijavljivanje preko društvenih mreža rade ispravno
* **Stvarni rezultati:** nije se moguće prijaviti preko društvenih mreža te se javlja greška *undefined: Social login configuration not found.*

![Neispravne tipke za prijavu preko društvenih mreža](slike_i_videozapisi/drugi_bug.jpg)

* **Preglednik:** Google Chrome
* **Operativni sustav:** Windows 10
* **Prioritet:** visoki

---

### *6. Greška prilikom učitavanja slike*

* **Koraci za reproduciranje:**
    1. Otvori početnu stranicu.
    2. Klikni na gumb za proširivanje stranice (u sredini na dnu stranice).
    3. Listaj stranicu prema dolje do slika s brojevima.
    4. Odaberi bilo koju sliku ispod brojeva (bijele slike).

* **Očekivani rezultati:** slika je pravilno učitana
* **Stvarni rezultati:** slika nije pravilno učitana, nego se prikazuje *placeholder*

<p align="center">
<video width="1000" controls >
  <source src="slike_i_videozapisi/bug_greska_kod_ucitavanja.mp4" type="video/mp4">
</video>
</p>

* **Preglednik:** Google Chrome
* **Operativni sustav:** Windows 10
* **Prioritet:** srednji

---

### *7. Greška prilikom pregledavanja prve objavljene slike*

* **Koraci prije testiranja (preconditions):** korisnik mora biti prijavljen na korisnički račun te stvoriti album koji sadrži najmanje dvije slike

* **Koraci za reproduciranje:**
    1. Otvori početnu stranicu.
    2. Klikni na gumb za otvaranje izbornika (Menu).
    3. Klikni na Profile.
    4. Otvori stvoreni album.
    5. Klikni na prvu objavljenu sliku unutar tog albuma.

* **Očekivani rezultati:** slika se učitala i ispravno se pokazuje, prikazuju se detalji slike
* **Stvarni rezultati:** slika i njezini detalji se nisu učitali, prikazuje se greška *404: page missing*

<p align="center">
<video width="1000" controls >
  <source src="slike_i_videozapisi/bug_greska_prva_slika_album.mp4" type="video/mp4">
</video>
</p>

* **Preglednik:** Google Chrome
* **Operativni sustav:** Windows 10
* **Prioritet:** visoki

---