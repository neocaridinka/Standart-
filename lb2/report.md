# Лабораторна робота №2

##Проєктування тестів. Checklist, Test Cases та
Decision Table

**Виконала:** Бірюкова Ксенія Олександрівна

**Група:** 6-1213-1ПІ

**Дата виконання:** 15.12.2026

## Тестовий об’єкт

SauceDemo

https://www.saucedemo.com/

## Тестове середовище

- Операційна система: Windows 11

- Браузер: Google Chrome

- Дата тестування: 15.12.2026


## Test Conditions

1. TCND-01 — Успішний вхід із правильними логіном і паролем.
2. TCND-02 — Вхід із неправильним логіном.
3. TCND-03 — Вхід із неправильним паролем.
4. TCND-04 — Вхід із порожнім полем Username.
5. TCND-05 — Вхід із порожнім полем Password.
6. TCND-06 — Вхід заблокованого користувача.

## Checklist

- [ ] Перевірити вхід із правильними логіном і паролем.
- [ ] Перевірити вхід із неправильним логіном.
- [ ] Перевірити вхід із неправильним паролем.
- [ ] Перевірити вхід із порожнім Username.
- [ ] Перевірити вхід із порожнім Password.
- [ ] Перевірити вхід заблокованого користувача.


## Test Cases

### TC-LOGIN-01

**Title:** Успішна авторизація standard_user

**Type:** Positive

**Preconditions:**
- Відкрита сторінка Login SauceDemo.
- Користувач не авторизований.

**Test Data:**
- Username: standard_user
- Password: secret_sauce

**Steps:**
1. Ввести standard_user у поле Username.
2. Ввести secret_sauce у поле Password.
3. Натиснути Login.

**Expected Result:**

Після введення правильних даних користувач успішно авторизується та переходить на сторінку Products.

**Actual Result:**

Буде заповнено після виконання тесту.

**Result:** Pending

### TC-LOGIN-02

**Title:** Авторизація з неправильним паролем

**Type:** Negative

**Preconditions:**
- Відкрита сторінка Login SauceDemo.
- Користувач не авторизований.

**Test Data:**
- Username: standard_user
- Password:  krevetka

**Steps:**
1. Ввести standard_user у поле Username.
2. Ввести wrong_password у поле Password.
3. Натиснути Login.

**Expected Result:**

Авторизація не повинна виконуватися. Система повинна показати повідомлення про неправильний логін або пароль.

**Actual Result:**

Буде заповнено після виконання тесту.

**Result:** Pending

### TC-LOGIN-03

**Title:** Авторизація заблокованого користувача

**Type:** Negative

**Preconditions:**
- Відкрита сторінка Login SauceDemo.
- Користувач не авторизований.

**Test Data:**
- Username: locked_out_user
- Password: secret_sauce

**Steps:**
1. Ввести locked_out_user у поле Username.
2. Ввести secret_sauce у поле Password.
3. Натиснути Login.

**Expected Result:**

Авторизація не повинна виконуватися. Система повинна показати повідомлення: "Epic sadface: Sorry, this user has been locked out".

**Actual Result:**

Буде заповнено після виконання тесту.

**Result:** Pending


## Decision Table

**R1:** Правильний Username, правильний Password, користувач не заблокований — успішний вхід.

**R2:** Правильний Username, правильний Password, користувач заблокований — повідомлення про блокування.

**R3:** Неправильний Username — повідомлення про помилку.

**R4:** Правильний Username, неправильний Password — повідомлення про помилку.

**R5:** Неправильний Username та Password — повідомлення про помилку.

### Test Cases Coverage

- TC-LOGIN-01 — R1
- TC-LOGIN-02 — R4
- TC-LOGIN-03 — R2

## Test Execution Results

- TC-LOGIN-01 — успішний вхід: Pass.
- TC-LOGIN-02 — вхід із неправильним паролем: Pass.
- TC-LOGIN-03 — вхід заблокованого користувача: Pass.

## Висновок

Під час лабораторної роботи було перевірено роботу авторизації на сайті SauceDemo.
Було створено умови тестування, список перевірок та три тестові випадки: один позитивний і два негативних. Також було складено таблицю рішень для різних варіантів введення логіна та пароля.

