# Analiza i Plan testiranja

### 1. Pregled funkcionalnosti

* Korisnik može pretraživati slike koje se nalaze na mrežnoj stranici pomoću tražilice.

* Korisnik može pregledavati slike koje se nalaze na mrežnoj stranici.

* Korisnik može pregledavati detalje odabrane slike (naziv i opis slike, tko je objavio sliku, kada...).

* Korisnik se može registrirati.

* Korisnik se može prijaviti na svoj korisnički račun pomoću email adrese ili korisničkog imena te pomoću korisničkog računa društvenih mreža (npr. Facebook, Google...).


### 2. Automation prioritizacija

**HIGH prioritet**:

* ***Register forma*** - Nužno je da Register forma radi ispravno zbog velikog broja korisnika koji se žele registrirati.

* ***Login forma*** - Nužno je da Login forma radi ispravno zbog velikog broja korisnika koji se žele prijaviti na svoj korisnički račun te koristiti mrežnu stranicu.

* ***Glavni dio stranice (slike)*** - Budući da se mrežna stranica temelji na slikama, bitno je da se sve slike ispravno prikazuju te da ih korisnici mogu pregledavati. Osim toga, bitno je da korisnici mogu pregledavati detalje o slikama.

**MEDIUM prioritet**:
* ***Tražilica*** - Mrežna stranica se može koristiti i bez tražilice, ali korištenje tražilice znatno olakšava korištenje mrežne stranice. Tražilica rješava problem tzv. *Infinite scroll-a* jer olakšava pregledavanje velikog broja slika koji se neprekidno učitava.


### 3. Test strategija

Najprije bih napisala test plan. Test plan bi se sastojao od glavnih dijelova: Tražilica, Register i Login forma, glavni dio stranice (slike) te Podnožje stranice. Testiranje bih započela manualnim, a zatim automatskim testiranjem. Nakon toga, izdvojila bih *bugove* koje sam pronašla tijekom testiranja.