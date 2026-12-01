---
tags: [meta, xuleta]
description: Xuleta de fórmules, propietats i unitats de l'app (pantalla /xuleta). Font de veritat; l'app la genera amb `npm run xuleta`.
creat: 2026-11-30
---

# Xuleta · fórmules, propietats i unitats

> **Com s'edita.** Cada `##` és una matèria amb el seu tema `{T09}`. Cada `###` és un bloc de la
> xuleta amb la categoria i la cita: `{formules §3.1}` · `{propietats §5.3.2}` · `{unitats §2.3}`.
> Les fórmules van en **LaTeX** entre `$…$` (decimals amb `{,}`: `9{,}8`). Una fila que **no surt
> al manual 2026** (Annex o el full de Pau) porta `⚑` al principi: a l'app surt marcada.
> Una dada dubtosa (el manual diu una cosa i les fonts de referència una altra) porta `❗`
> darrere: a l'app surt amb un avís «pot no ser correcta».
> Després d'editar: `cd App && npm run xuleta` (valida el LaTeX i regenera les dades).
> Fonts: les seccions «Fórmules i xifres clau» del temari + el full de Pau de l'opo passada
> (pestanyes Formules i Propietats físiques), validat el 30/11/2026.

## Física {T09}

### Àrees {formules §3.1}
| Figura | Àrea |
|---|---|
| Quadrat | $A = l^2$ |
| Rectangle | $A = b \cdot h$ |
| Triangle | $A = \dfrac{b \cdot h}{2}$ |
| Paral·lelogram | $A = b \cdot h$ |
| Trapezi | $A = \dfrac{B + b}{2} \cdot h$ |
| Rombe | $A = \dfrac{D \cdot d}{2}$ (diagonals) |
| Cercle | $A = \pi \, r^2$ |

### Volums {formules §3.1}
| Cos | Volum |
|---|---|
| Cub | $V = l^3$ |
| Ortoedre | $V = a \cdot b \cdot c$ |
| Prisma | $V = A_{base} \cdot h$ |
| Cilindre | $V = \pi \, r^2 \, h$ |
| Piràmide | $V = \dfrac{A_{base} \cdot h}{3}$ |
| Con | $V = \dfrac{\pi \, r^2 \, h}{3}$ |
| Esfera | $V = \dfrac{4}{3} \, \pi \, r^3$ |

### Trigonometria {formules §3.2}
| Fórmula | Expressió | Notes |
|---|---|---|
| Pitàgores | $c^2 = a^2 + b^2$ | Només triangles rectangles; $c$ = hipotenusa |
| Regla del 3-4-5 | $3^2 + 4^2 = 5^2$ | Costats 3-4-5 (o 6-8-10…) → angle de 90° |
| Sinus | $\sin\alpha = \dfrac{\text{oposat}}{\text{hipotenusa}}$ | |
| Cosinus | $\cos\alpha = \dfrac{\text{adjacent}}{\text{hipotenusa}}$ | |
| Tangent | $\tan\alpha = \dfrac{\text{oposat}}{\text{adjacent}} = \dfrac{\sin\alpha}{\cos\alpha}$ | |

### Valors de sinus, cosinus i tangent {formules §3.3}
| | 0° | 30° | 45° | 60° | 90° |
|---|---|---|---|---|---|
| $\sin$ | $0$ | $\tfrac{1}{2} = 0{,}5$ | $\tfrac{\sqrt2}{2} \approx 0{,}71$ | $\tfrac{\sqrt3}{2} \approx 0{,}87$ | $1$ |
| $\cos$ | $1$ | $\tfrac{\sqrt3}{2} \approx 0{,}87$ | $\tfrac{\sqrt2}{2} \approx 0{,}71$ | $\tfrac{1}{2} = 0{,}5$ | $0$ |
| $\tan$ | $0$ | $\tfrac{\sqrt3}{3} \approx 0{,}58$ | $1$ | $\sqrt3 \approx 1{,}73$ | $\infty$ |

### Cinemàtica {formules §4.1}
| Fórmula | Expressió | Unitats i notes |
|---|---|---|
| MRU · velocitat | $v = \dfrac{d}{t} = \dfrac{x_f - x_i}{t}$ | $v$ (m/s) · $d$ (m) · $t$ (s) |
| MRU · posició | $x_f = x_i + v\,t$ | |
| MUA · acceleració | $a = \dfrac{\Delta v}{t} = \dfrac{v_f - v_i}{t}$ | $a$ (m/s²) |
| MUA · velocitat final | $v_f = v_i + a\,t$ | |
| MUA · distància | $d = v_i\,t + \tfrac{1}{2}\,a\,t^2$ | |
| MUA · sense temps | $v_f^2 = v_i^2 + 2\,a\,d$ | La més útil en caigudes |
| Velocitat mitjana | $v_m = \dfrac{d}{t} = \dfrac{v_i + v_f}{2}$ | La 2a, només en MUA |

### Moviment circular {formules §4.1.5}
| Fórmula | Expressió | Unitats i notes |
|---|---|---|
| Velocitat angular | $\omega = \dfrac{\theta}{t}$ | $\omega$ (rad/s) · una volta = $2\pi$ rad = 360° |
| Període i freqüència | $f = \dfrac{1}{T}$ | $f$ (Hz = voltes/s) · $T$ (s/volta) |
| Angular amb $T$ o $f$ | $\omega = \dfrac{2\pi}{T} = 2\pi f$ | |
| Velocitat lineal | $v = \omega \, r$ | |
| Acceleració angular | $\alpha = \dfrac{\omega_f - \omega_i}{t}$ | Només en MCUA |
| Acceleració centrípeta | $a_c = \omega^2 \, r = \dfrac{v^2}{r}$ | Sempre cap al centre |

### Dinàmica i estàtica {formules §4.2}
| Fórmula | Expressió | Unitats i notes |
|---|---|---|
| 2a llei de Newton | $F = m \cdot a$ | $1\,\text{N} = 1\,\text{kg}\cdot\text{m/s}^2$ |
| Pes | $P = m \cdot g$ | $P$ en N (varia amb $g$); la massa, en kg, no varia |
| Quantitat de moviment | $p = m \cdot v$ | kg·m/s · vectorial |
| Conservació de $p$ | $\sum p_{inicial} = \sum p_{final}$ | Sistema aïllat |
| Moment d'una força | $M = F \cdot d$ | N·m · efecte de rotació |
| Equilibri | $\sum F = 0$ i $\sum M = 0$ | Les dues condicions |
| Fregament | $F_f = \mu \cdot F_N$ | $\mu$ adimensional; $\mu_s > \mu_d$ |
| ⚑ Normal en pla inclinat | $N = m\,g\cos\alpha$ | |
| ⚑ Energia elàstica | $E_p = \tfrac{1}{2}\,k\,x^2$ | $k$: constant del ressort |

### Treball, energia i potència {formules §4.4}
| Fórmula | Expressió | Unitats i notes |
|---|---|---|
| Treball | $W = F \cdot d$ | J · amb angle, només la component projectada |
| ⚑ Treball amb angle | $W = F \cdot d \cdot \cos\theta$ | 0° màxim · 90° nul · 180° negatiu |
| Energia cinètica | $E_c = \tfrac{1}{2}\,m\,v^2$ | Escalar |
| Cinètica de rotació | $E_r = \tfrac{1}{2}\,I\,\omega^2$ | $I$: moment d'inèrcia (kg·m²) |
| Energia potencial | $E_p = m\,g\,h$ | $g = 9{,}8\,\text{m/s}^2$ |
| Conservació | $E_c + E_p = \text{constant}$ | Només forces conservatives |
| Amb fregament | $E_{inicial} + W_{nc} = E_{final}$ | $W_{nc} < 0$ sempre |
| ⚑ Forces vives | $W = \Delta E_c$ | |
| Potència | $P = \dfrac{W}{t} = F \cdot v$ | W = J/s |
| Rendiment | $\eta = \dfrac{E_{útil}}{E_{consumida}} \cdot 100$ | Sempre < 100 % |
| Rendiment global | $\eta = \eta_1 \cdot \eta_2 \cdot \eta_3 \cdots$ | Producte dels parcials |

### Màquines simples {formules §5}
| Fórmula | Expressió | Notes |
|---|---|---|
| Avantatge mecànic | $AM = \dfrac{F_{sortida}}{F_{entrada}} = \dfrac{d_{entrada}}{d_{sortida}}$ | $AM > 1$ multiplica la força |
| Palanca | $F_e \cdot d_e = F_s \cdot d_s$ | Equilibri de moments |
| Pla inclinat · força | $F = P \sin\alpha = P\,\dfrac{h}{L}$ | |
| Pla inclinat · AM | $AM = \dfrac{L}{h}$ | $L$: hipotenusa · $h$: alçada |
| Torn | $AM = \dfrac{R}{r}$ | $R$: manovella · $r$: tambor |
| Politja fixa | $AM = 1$ | Només canvia la direcció |
| Politja mòbil | $AM = 2$ | |
| Polispast | $AM$ = trams de corda que sostenen la càrrega | |
| ⚑ Polispast compost | $AM = 2^{n}$ | $n$: politges mòbils |
| ⚑ Longitud de corda | $L = AM \cdot d$ | Menys força, més recorregut |
| ⚑ Politja mòbil amb angle | $F = \dfrac{R}{2\cos(\theta/2)}$ | 60° → ×1,15 · 120° → ×2 |
| ⚑ Càrrega a l'ancoratge | $F = 2\,R\cos(\theta/2)$ | 0° → 2R · 120° → R |
| ⚑ Cargol de banc | $AM = \dfrac{2\pi r}{p}$ | $p$: pas de rosca |
| ⚑ Avanç del cargol | $\text{avanç} = p \cdot n_{filets}$ | |
| ⚑ Engranatges | $n_e \, z_e = n_s \, z_s$ | $n$: velocitat de gir · $z$: dents |
| ⚑ Relació de transmissió | $i = \dfrac{n_s}{n_e} = \dfrac{z_e}{z_s}$ | |
| ⚑ Mòdul | $m = \dfrac{d_{primitiu}}{z}$ | Engranen amb el mateix mòdul |

### Magnituds fonamentals del SI {unitats §2.1}
| Magnitud | Unitat | Símbol |
|---|---|---|
| Longitud | metre | m |
| Massa | quilogram | kg |
| Temps | segon | s |
| Temperatura | kelvin | K |
| Intensitat de corrent | ampere | A |
| Quantitat de substància | mol | mol |
| Intensitat lluminosa | candela | cd |

> Les 3 primeres són les fonamentals de la mecànica. El **nom** de la unitat va en minúscula; el **símbol**, en majúscula només si ve d'una persona (N, J, W, Pa).

### Prefixos del SI {unitats §2.4}
| Prefix | Símbol | Factor |
|---|---|---|
| ⚑ tera | T | $10^{12}$ |
| giga | G | $10^{9}$ |
| mega | M | $10^{6}$ |
| quilo | k | $10^{3}$ |
| hecto | h | $10^{2}$ |
| deca | da | $10^{1}$ |
| deci | d | $10^{-1}$ |
| centi | c | $10^{-2}$ |
| mil·li | m | $10^{-3}$ |
| micro | µ | $10^{-6}$ |
| nano | n | $10^{-9}$ |
| ⚑ pico | p | $10^{-12}$ |

### Equivalències {unitats §2.3}
| Magnitud | Equivalència |
|---|---|
| Temps | $1\,\text{h} = 60\,\text{min} = 3\,600\,\text{s}$ |
| Superfície | $1\,\text{ha} = 10\,000\,\text{m}^2$ |
| Volum | $1\,\text{L} = 0{,}001\,\text{m}^3 = 1\,000\,\text{cm}^3$ |
| Velocitat | $1\,\text{m/s} = 3{,}6\,\text{km/h}$ |
| Pressió | $1\,\text{bar} = 100\,000\,\text{Pa} \approx 1{,}02\,\text{kg/cm}^2 \approx 10{,}2\,\text{m.c.a.}$ |
| Força | $1\,\text{kgf} = 9{,}8\,\text{N} \approx 1\,\text{daN}$ |
| Potència | $1\,\text{CV} = 735{,}5\,\text{W}$ · ⚑ $1\,\text{HP} = 745{,}7\,\text{W}$ |
| ⚑ Energia | $1\,\text{kWh} = 3{,}6\,\text{MJ}$ |
| Angle | $1\,\text{rad} = 57{,}3°$ · $360° = 2\pi\,\text{rad}$ |
| Velocitat angular | $1\,\text{rad/s} = 9{,}55\,\text{rpm}$ |
| Temperatura | $T(\text{K}) = T(°\text{C}) + 273$ |
| ⚑ Fahrenheit | $°\text{F} = \tfrac{9}{5}\,°\text{C} + 32$ |
| Gravetat | $g = 9{,}8\,\text{m/s}^2$ |

## Teoria del foc i agents extintors {T08}

### Fórmules del foc {formules §5.3.2}
| Fórmula | Expressió | Notes |
|---|---|---|
| Rang d'inflamabilitat | $RI = LSI - LII$ | En % de volum a l'aire |
| ⚑ Límits (definició) | $\%\,L = \dfrac{V_{combustible}}{V_{mescla}} \cdot 100$ | |
| Radiació i temperatura | $E \propto T^4$ | Puja amb la 4a potència de $T$ |
| Radiació i distància | $I \propto \dfrac{1}{d^2}$ | Doble distància → ¼ de radiació |

### Reaccions de combustió {formules §3.1.2}
| Reacció | Equació | Notes |
|---|---|---|
| Metà, completa | $\mathrm{CH_4 + 2\,O_2 \rightarrow CO_2 + 2\,H_2O}$ | Flama blava; màxima energia |
| Metà, incompleta | $\mathrm{2\,CH_4 + 3\,O_2 \rightarrow 2\,CO + 4\,H_2O}$ | Falta O₂: CO i sutge, flama taronja |
| Propà | $\mathrm{C_3H_8 + 5\,O_2 \rightarrow 3\,CO_2 + 4\,H_2O}$ | |
| Termita | Al + òxid metàl·lic → Al₂O₃ + metall fos | > 2.500 °C; l'O₂ ve de l'òxid |

### Oxigen i combustió {propietats §8.1}
| Situació | O₂ |
|---|---|
| Aire | 21 % |
| Mínim per mantenir flama | 16 % |
| La flama s'extingeix | < 14 % |
| Brases encara actives | 5–8 % |
| Combustió ×2 | 24 % |
| Combustió ×4 | 40 % |
| Gasos inerts (disseny) | 10–12,5 % |

### Punts d'inflamació i d'autoinflamació {propietats §5.3.1}
| Substància | Inflamació (°C) | Autoinflamació (°C) |
|---|---|---|
| Gasolina | < −20 | ≈ 220 ❗ |
| Acetona | −19 | 465 |
| Alcohol etílic | 12 | 370 |
| Gasoil | 60 | 220–300 |
| Fusta de pi | 225 | 280 |
| Hidrogen | gas | 560 |
| Metà | gas | 540 |
| Propà | gas | 465 |
| Etilè | gas | 425 |
| Butà | gas | 360 |
| Acetilè | gas | 350 ❗ |

### Límits d'inflamabilitat {propietats §5.3.2}
| Gas o vapor | LII (%) | LSI (%) | Rang |
|---|---|---|---|
| Hidrogen | 4 | 75 | 71 |
| Monòxid de carboni | 12,5 | 74 | 61,5 |
| Metà | 5 | 15 | 10 |
| Propà | 2,1 | 9,5 | 7,4 |
| Butà | 1,8 | 8,4 | 6,6 |
| Gasolina | 1,4 | 7,6 | 6,2 |
| ⚑ Acetilè | 2,5 | 100 | 97,5 |
| ⚑ Amoníac | 15 | 28 | 13 |
| ⚑ Acetona | 2,5 | 13 | 10,5 |

> Com més gran la molècula (més carbonis), més baixos els límits i més baixa l'autoinflamació.

### Densitat relativa dels gasos (aire = 1) {propietats §5.3.3}
| Gas o vapor | Densitat relativa | |
|---|---|---|
| Hidrogen | 0,07 | puja |
| Metà | 0,55 | puja |
| Monòxid de carboni | 0,97 | ≈ aire |
| Propà | 1,55 | baixa |
| Butà | 2,0 | baixa |
| Acetona | 2,0 | baixa |
| Toluè | 3,1 | baixa |
| Vapors de gasolina | 3–4 | baixa |

### Poder calorífic inferior {propietats §5.3.4}
| Combustible | PCI (MJ/kg) |
|---|---|
| Hidrogen | 120 |
| Metà | 50 |
| Propà | 46,3 |
| Butà | 45,7 |
| Gasolina | 44 |
| Gasoil | 43 |
| Polietilè | 43 |
| ⚑ Metanol | 22,7 |
| Fusta de pi seca | 18,5 |

> Com més petita la molècula, més poder calorífic per kg.

### ⚑ Escumes {formules Annex}
| Fórmula | Expressió | Notes |
|---|---|---|
| Coeficient d'expansió | $CE = \dfrac{V_{escuma}}{V_{mescla}}$ | |
| Mescla escumant | $V_{mescla} = \dfrac{V_{escuma}}{CE}$ | En litres |
| Dosificació | $\%\,dos = \dfrac{V_{escumogen}}{V_{mescla}} \cdot 100$ | |
| Escumogen necessari | $V_{escumogen} = \%\,dos \cdot V_{mescla}$ | |
| Taxa d'aplicació | $\text{L/(min·m}^2)$ | Cabal per superfície |

## Química {T10}

### Gasos i mols {formules §5}
| Fórmula | Expressió | Unitats i notes |
|---|---|---|
| Nombre màssic | $A = Z + N$ | $Z$: protons · $N$: neutrons |
| Mols | $n = \dfrac{m}{M}$ | $m$ (g) · $M$ (g/mol) |
| Gasos ideals | $P\,V = n\,R\,T$ | $R = 0{,}0821\,\tfrac{\text{L·atm}}{\text{mol·K}}$ · $T$ en K |
| Boyle-Mariotte ($T$ ct.) | $P_1 V_1 = P_2 V_2$ | $P$ i $V$ inversos |
| Gay-Lussac ($V$ ct.) | $\dfrac{P_1}{T_1} = \dfrac{P_2}{T_2}$ | $P$ i $T$ directes |
| Charles ($P$ ct.) | $\dfrac{V_1}{T_1} = \dfrac{V_2}{T_2}$ | $V$ i $T$ directes |
| ⚑ Dalton | $P_T = P_1 + P_2 + \cdots$ | Pressions parcials |
| ⚑ Avogadro | $V = k \cdot n$ | $P$ i $T$ constants |
| ⚑ Concentració de gas | $\text{mg/m}^3 = \dfrac{\text{ppm} \cdot M}{24{,}04}$ | A 20 °C i 1 atm; $M$ = massa molecular |
| ⚑ Molaritat | $M = \dfrac{\text{mols solut}}{\text{L dissolució}}$ | |
| ⚑ Molalitat | $m = \dfrac{\text{mols solut}}{\text{kg dissolvent}}$ | |
| ⚑ % en massa | $\% = \dfrac{m_{solut}}{m_{dissolució}} \cdot 100$ | |

### Calor i termodinàmica {formules §7}
| Fórmula | Expressió | Notes |
|---|---|---|
| 1a llei | $\Delta U = q + w$ | $q > 0$ absorbeix · $q < 0$ cedeix |
| Entalpia | $\Delta H = \Delta U + P\,\Delta V$ | A $P$ constant, $\Delta H = q_p$ |
| Treball d'expansió | $W = -P_{ext}\,\Delta V$ | |
| Calor sensible | $Q = m \, c_e \, \Delta T$ | |
| Calor latent | $Q = m \, L$ | Canvi d'estat a $T$ constant |
| Alcans | $\mathrm{C_nH_{2n+2}}$ | Enllaç senzill, acaben en -à |
| Alquens | $\mathrm{C_nH_{2n}}$ | Doble enllaç, acaben en -è |

> Exemple: 1 kg d'aigua de 20 °C a vapor → $1000 \cdot 1 \cdot 80 + 1000 \cdot 539 = 619\,000$ cal = **619 kcal**.

### Constants {unitats §5.2}
| Constant | Valor |
|---|---|
| Nombre d'Avogadro | $6{,}022 \cdot 10^{23}\,\text{mol}^{-1}$ |
| Volum molar (0 °C, 1 atm) | $22{,}4\,\text{L/mol}$ |
| ⚑ Volum molar (20 °C, 1 atm) | $24{,}04\,\text{L/mol}$ |
| Constant dels gasos | $R = 0{,}0821\,\tfrac{\text{L·atm}}{\text{mol·K}} = 8{,}31\,\tfrac{\text{J}}{\text{mol·K}}$ |
| Massa molar de l'aigua | $18\,\text{g/mol}$ |
| Equivalència calòrica | $1\,\text{cal} = 4{,}18\,\text{J}$ |
| Zero absolut | $0\,\text{K} = -273\,°\text{C}$ |
| ⚑ 1 Torr | $1\,\text{mmHg}$ |

### Propietats de l'aigua {propietats §7.3}
| Propietat | Valor |
|---|---|
| Densitat | 1 g/cm³ = 1.000 kg/m³ |
| Calor específica | 4.180 J/(kg·°C) = 1 cal/(g·°C) |
| Calor específica del gel i del vapor | 0,5 cal/(g·°C) |
| Calor latent de fusió | 79,7 cal/g = 333 kJ/kg |
| Calor latent de vaporització | 539 cal/g = 2.253 kJ/kg |
| Viscositat (20 °C) | 1 cP = 0,001 Pa·s |
| Conductivitat tèrmica | 20 vegades la de l'aire |

### Calor específica {propietats §7.3.1}
| Material | J/(kg·°C) |
|---|---|
| Aigua | 4.180 |
| Gel | 2.100 |
| Sorra | 840 |
| Ferro | 460 |
| Coure | 400 |

### Punt crític {propietats §6.2.2}
| Substància | $T_c$ (°C) | $P_c$ (atm) |
|---|---|---|
| Heli | −267,9 | 3,3 ❗ |
| Hidrogen | −239,9 | 12,8 |
| Nitrogen | −146,8 | 33,5 |
| Oxigen | −118,4 | 49,8 |
| Metà | −82,1 | 45,8 |
| CO₂ | 30,1 | 72,9 |
| Acetilè | 35,2 | 61,6 |
| Butà | 152,0 | 37,5 |
| Aigua | 374,4 | 218,3 |

> Gasos **comprimits**: $T_c < -10$ °C · gasos **liquats**: $T_c$ entre −10 i 70 °C.

### Densitats {propietats §9.1}
| Material | kg/m³ |
|---|---|
| Gasolina | 720 |
| Alcohol etílic | 790 |
| ⚑ Gasoil | 850 |
| Oli | 920 |
| ⚑ Gel | 920 |
| Aigua | 1.000 |
| Aigua de mar | 1.025 |
| ⚑ Glicerina | 1.260 |
| Formigó en massa (HM) | 2.300 |
| Formigó armat (HA) | 2.500 |
| ⚑ Alumini | 2.700 |
| Acer | 7.850 |
| ⚑ Coure | 8.940 |
| ⚑ Plom | 11.340 |
| ⚑ Mercuri | 13.580 |
| ⚑ Or | 19.300 |

> Líquids: densitat relativa > 1 s'enfonsen, < 1 suren (gasolina 0,72 sura).

## Electricitat {T11}

### Corrent continu {formules §4}
| Fórmula | Expressió | Unitats i notes |
|---|---|---|
| Llei d'Ohm | $V = I \cdot R$ | $I$ (A) · $V$ (V) · $R$ (Ω) |
| Efecte Joule | $Q = I^2 \, R \, t$ | Doble corrent → 4 vegades la calor |
| Potència | $P = V \cdot I = I^2 R$ | W |
| Energia | $E = P \cdot t$ | Wh o kWh |
| Energia d'una bateria | $\text{Wh} = \text{Ah} \cdot V$ | Wh ≠ Ah |
| ⚑ Càrrega | $Q = I \cdot t$ | $1\,\text{C} = 1\,\text{A·s}$ |
| ⚑ Tensió | $1\,\text{V} = 1\,\text{J/C}$ | |
| ⚑ Coulomb | $F = k\,\dfrac{q_1\,q_2}{d^2}$ | $k = 9 \cdot 10^{9}\,\text{N·m}^2/\text{C}^2$ |
| ⚑ Camp elèctric | $F = q \cdot E$ | |
| ⚑ Resistència d'un fil | $R = \rho\,\dfrac{L}{S}$ | $\rho$ en Ω·mm²/m · $S$ en mm² |

### Circuits {formules §5.2}
| Connexió | Resistència | Corrent i tensió |
|---|---|---|
| Sèrie | $R_T = R_1 + R_2 + R_3$ | Mateixa $I$; $V_i = I \cdot R_i$ |
| Paral·lel | $\dfrac{1}{R_T} = \dfrac{1}{R_1} + \dfrac{1}{R_2} + \dfrac{1}{R_3}$ | Mateixa $V$; $I_T = I_1 + I_2 + I_3$ |

> En paral·lel, $R_T$ és més petita que la resistència més petita.

### Corrent altern {formules §7.2}
| Fórmula | Expressió | Notes |
|---|---|---|
| Factor de potència | $FP = \cos\varphi = \dfrac{P}{S}$ | Entre 0 i 1 |
| Potència trifàsica | $P_T = 3 \cdot P_{fase}$ | Sistema equilibrat |
| ⚑ Potència activa | $P = V\,I\cos\varphi$ | W |
| ⚑ Potència reactiva | $Q = V\,I\sin\varphi$ | VAr |
| ⚑ Potència aparent | $S = V\,I$ · $S^2 = P^2 + Q^2$ | VA |
| ⚑ Estrella | $V_{línia} = \sqrt3 \, V_{fase}$ · $I_{línia} = I_{fase}$ | |
| ⚑ Triangle | $V_{línia} = V_{fase}$ · $I_{línia} = \sqrt3 \, I_{fase}$ | |
| ⚑ Reactància capacitiva | $X_C = \dfrac{1}{2\pi f C}$ | $C$ en farads |
| ⚑ Reactància inductiva | $X_L = 2\pi f L$ | $L$ en henrys |
| ⚑ Capacitat | $C = \dfrac{Q}{V}$ | |
| ⚑ Velocitat de sincronisme | $n = \dfrac{60\,f}{p} = \dfrac{120\,f}{\text{nº pols}}$ | $p$: parells de pols · $n$ en rpm |

### Valors elèctrics {unitats §7.2}
| Valor | Dada |
|---|---|
| 1 coulomb | $6{,}242 \cdot 10^{18}$ electrons |
| ⚑ Càrrega de l'electró | $-1{,}6 \cdot 10^{-19}\,\text{C}$ |
| Freqüència a Europa | 50 Hz (cicle de 20 ms) |
| Monofàsica | 230 V eficaç · ≈ 325 V de pic |
| Trifàsica | 400 V entre fases · 566 V de pic |
| Desfasament trifàsic | 120° |
| Fibril·lació | 30 mA a 50 Hz |
| Tensió segura, sec | 50 V AC · 120 V DC |
| Tensió segura, humit | 25 V AC · 60 V DC |

### ⚑ Resistivitat dels metalls {propietats Annex}
| Metall | Ω·mm²/m |
|---|---|
| Plata | 0,016 |
| Coure | 0,017 |
| Or | 0,024 |
| Alumini | 0,028 |
| Níquel | 0,070 |
| Ferro | 0,097 |
| Platí | 0,106 |
| Estany | 0,11 |

> Millor conductor: la plata; el coure és el que es fa servir (barat i gairebé igual).

## Instal·lacions {T12}

### Tensions de la xarxa {unitats §2}
| Etapa | Tensió |
|---|---|
| Transport (AT) | > 66 kV (fins a 400 kV) |
| Distribució primària (MT) | 1–66 kV |
| Distribució secundària (BT) | < 1.000 V |
| Consum monofàsic | 230 V |
| Consum trifàsic | 400 V |

### Pressions del gas natural {unitats §4.2}
| Xarxa | Pressió |
|---|---|
| Transport primari | > 16 bar |
| Transport secundari | 4–16 bar |
| Distribució | fins a 4 bar |
| Arribada a l'usuari | ≤ 0,4 bar |
| Consum domèstic | ≈ 0,05 bar |
| ⚑ Índex de Wobbe | $W = \dfrac{PCS}{\sqrt{d_r}}$ |

## Hidràulica i bombes {T13}

### Hidrostàtica {formules §3}
| Fórmula | Expressió | Unitats i notes |
|---|---|---|
| Pressió | $P = \dfrac{F}{S}$ | Pa = N/m² |
| Pressió absoluta | $P_{abs} = P_{rel} + P_{atm}$ | |
| Pascal (èmbol) | $F = P \cdot S$ | |
| ⚑ Premsa hidràulica | $\dfrac{F_1}{S_1} = \dfrac{F_2}{S_2}$ | El treball es conserva |
| Stevin | $P = \rho \, g \, h$ | 10 m d'aigua ≈ 1 bar |
| Arquimedes | $E = \rho \, g \, V$ | $V$: volum desplaçat |
| ⚑ Pes aparent | $P_{ap} = P - E$ | |
| ⚑ Pes específic | $\gamma = \rho \, g$ | N/m³ |

### Hidrodinàmica {formules §4}
| Fórmula | Expressió | Unitats i notes |
|---|---|---|
| Cabal | $Q = \dfrac{V}{t} = S \cdot v$ | m³/s |
| Continuïtat | $S_1 \, v_1 = S_2 \, v_2$ | Secció petita, més velocitat |
| Bernoulli (pressió) | $P + \tfrac{1}{2}\rho v^2 + \rho g h = \text{ct.}$ | Estàtica + dinàmica + potencial |
| Bernoulli (càrrega) | $H = \dfrac{P}{\rho g} + \dfrac{v^2}{2g} + h$ | En m.c.a. |
| Pressió dinàmica | $P_{din} = \tfrac{1}{2}\rho v^2 = 500\,v^2$ | Pa, amb aigua |
| Balanç amb pèrdues | $H_1 = H_2 + \Delta H$ | |
| Darcy-Weisbach | $\Delta H_L = f\,\dfrac{L}{D}\,\dfrac{v^2}{2g}$ | Pèrdues per fregament |
| Pèrdues singulars | $\Delta H_S = K\,\dfrac{v^2}{2g}$ | Colzes, vàlvules… |
| Pèrdua total | $\Delta H = \Delta H_L + \Delta H_S$ | |
| ⚑ Torricelli | $v = \sqrt{2 g h}$ | No depèn de la densitat |
| ⚑ Cabal d'una llança | $Q = K\sqrt{P}$ | $K$: factor del fabricant |
| ⚑ Reynolds | $Re = \dfrac{\rho \, v \, D}{\mu}$ | Laminar < 2.000 |
| ⚑ Viscositat cinemàtica | $\nu = \dfrac{\mu}{\rho}$ | m²/s |
| ⚑ Volum d'una mànega | $V = \dfrac{\pi D^2}{4} \, L$ | |

### ⚑ Bombes i cop d'ariet {formules Annex}
| Fórmula | Expressió | Notes |
|---|---|---|
| Alçada manomètrica | $H = H_{geo} + \Delta H + P_{llança}$ | m.c.a. |
| Potència hidràulica | $P = \rho \, g \, Q \, H$ | W |
| Potència a l'eix | $P_{eix} = \dfrac{P_{hidr}}{\eta}$ | |
| Temps crític | $t_c = \dfrac{2L}{a}$ | $a$: celeritat de l'ona |
| Tancament ràpid (Jukovski / Allievi) | $\Delta p = \rho \, a \, \Delta v$ · $\Delta h = \dfrac{a\,v}{g}$ | Si $t < t_c$ |
| Tancament lent (Michaud) | $\Delta h = \dfrac{2\,L\,v}{g\,t}$ | Si $t > t_c$ |

> Bomba centrífuga: més pressió, menys cabal.

### Constants hidràuliques {unitats §3}
| Magnitud | Valor |
|---|---|
| Regla d'or | 1 bar = 10 m.c.a. ≈ 1 kg/cm² ≈ 1 atm |
| 1 atm | 101.325 Pa = 1,013 bar = 760 mmHg |
| 1 mmHg | 133,3 Pa |
| 1 psi | 6.895 Pa |
| Densitat de l'aigua | 1.000 kg/m³ (mar: 1.025) |
| Viscositat de l'aigua | 0,001 Pa·s |
| Pressió atmosfèrica | baixa 0,129 m.c.a. cada 100 m |
| Aspiració pràctica | 7–8 m (teòrica 10,33 m) |
| Pressió de treball | 7–15 bar |

### Mànegues {unitats §6.1}
| Diàmetre | Cabal a 2,5 m/s | Litres per tram de 20 m | Pressió |
|---|---|---|---|
| 25 mm | 73,6 L/min | 10 L | 40 bar (treball) |
| 45 mm | 238,6 L/min | 30 L | 20 bar (prova) |
| 70 mm | 577,3 L/min | 77 L | 18 bar (prova) |

## Cartografia {T14}

### Escales i distàncies {formules §2.3}
| Fórmula | Expressió | Notes |
|---|---|---|
| Escala | $1 : N$ | 1:25.000 → 1 cm = 250 m |
| Distància entre dos punts UTM | $d = \sqrt{\Delta X^2 + \Delta Y^2}$ | En metres |
| ⚑ Escala en superfícies | $S_{terreny} = S_{mapa} \cdot N^2$ | L'escala s'aplica dues vegades |
| ⚑ Pendent | $\% = \dfrac{\text{desnivell}}{\text{distància horitzontal}} \cdot 100$ | 100 % = 45° |
| ⚑ Azimut | $\text{azimut} = \text{rumb} \pm \text{declinació}$ | |

### ⚑ Equidistància de les corbes {unitats Annex}
| Escala | Equidistància |
|---|---|
| 1:250.000 | 100 m |
| 1:50.000 | 20 m |
| 1:25.000 | 10 m |
| 1:10.000 | 5 m |

## Construcció {T15}

### ⚑ Resistència de materials {formules Annex}
| Fórmula | Expressió | Notes |
|---|---|---|
| Tensió | $\sigma = \dfrac{F}{A}$ | MPa = N/mm² |
| Tallant | $\tau = \dfrac{V}{A}$ | Trencament sense avís |
| Inèrcia d'una secció rectangular | $I = \dfrac{b\,h^3}{12}$ | Doblar el cantell → ×8 |
| Moment en voladís | $M = F \cdot L$ | Màxim a l'encastament |
| Esveltesa | $\lambda = \dfrac{L_k}{i}$ | |
| Càrrega crítica d'Euler | $P_k = \dfrac{\pi^2 E I}{L_k^2}$ | |
| Equilibri 2D | $\sum F_x = 0$ · $\sum F_y = 0$ · $\sum M = 0$ | |
| Fonament | $A \geq \dfrac{N}{\sigma_{adm}}$ | |
| Inèrcia tèrmica | $\sqrt{\lambda \, \rho \, c}$ | Conductivitat · densitat · calor específica |

### Acer i formigó amb el foc {propietats}
| Material | Temperatura | Efecte |
|---|---|---|
| Acer | 300–350 °C | Comença a perdre resistència |
| Acer | ≈ 600 °C | Ha perdut ≈ 50 % |
| Formigó | des de ≈ 100 °C | Spalling (esclat) |
| ⚑ Formigó | < 300 °C | Color normal, no perd resistència |
| ⚑ Formigó | 300–600 °C | Rosat; comença a perdre resistència |
| ⚑ Formigó | 600–900 °C | Gris blanquinós; molt afeblit |
| ⚑ Formigó | 900–1.000 °C | Groguenc (beix); resistència nul·la |

### ⚑ Mòdul de Young (rigidesa) {propietats Annex}
| Material | GPa |
|---|---|
| Acer | 210 |
| Ceràmica | ≈ 150 |
| Coure | 120 |
| Bronze | 110 |
| Alumini | 70 |
| Granit | ≈ 50 |
| Formigó | 20–40 |

### ⚑ Conductivitat tèrmica {propietats Annex}
| Material | W/(m·K) |
|---|---|
| Coure | 385 |
| Alumini | 205 |
| Ferro | 80 |
| Acer | 50 |
| Formigó | 1,5–2 |
| Ciment | 1–1,5 |
| Calç | 0,6–0,9 |
| Aigua | 0,58 |
| Guix | 0,25–0,45 |
| Fusta | 0,18 |
| Aire | 0,026 |

## Motors i mecànica {T19}

### ⚑ Motors {formules Annex}
| Fórmula | Expressió | Notes |
|---|---|---|
| Parell | $M = F \cdot d$ | N·m; màxim a rpm intermèdies |
| Potència | $P = M \cdot \omega$ | $\omega$ en rad/s ($\omega = \tfrac{2\pi \, n}{60}$) |
| Cilindrada | $V = \pi \, r^2 \cdot \text{carrera} \cdot \text{nº cilindres}$ | |
| Relació de compressió | $RC = \dfrac{V_u + V_c}{V_c}$ | $V_u$: cilindrada unitària · $V_c$: cambra |
| Suports del cigonyal | nº cilindres + 1 | Motor en línia |
| Cicle de 4 temps | 2 voltes del cigonyal = 1 de l'arbre de lleves | |
| Ordre d'encesa (4 cil.) | 1-3-4-2 | |
| Sonda lambda | $\lambda = 1$ estequiomètrica · $< 1$ rica · $> 1$ pobre | |

## Equips de protecció (ERA) {T20}

### Consum de l'ERA {formules §3.4}
| Fórmula | Expressió | Exemple |
|---|---|---|
| Aire total | $V_{aire} = P_{càrrega} \cdot V_{ampolla}$ | 300 bar × 6,8 L = 2.040 L |
| Reserva | ≈ 25 % | No es fa servir per treballar |
| Autonomia | $t = \dfrac{V_{útil}}{\text{consum}}$ | 1.530 L ÷ 50 L/min ≈ 30 min |

## Incendis {T24}

### Cabals de les línies {unitats §4.1.2}
| Línia | Cabal genèric | Ús |
|---|---|---|
| 25 mm | ≈ 250 L/min | Ràpida, alta mobilitat |
| 45 mm | ≈ 400 L/min | Més cabal i refredament |

### Alineació de forces (CPS) {formules T25 §3.3}
| Factor | Suma 1 quan… |
|---|---|
| Orientació | el combustible és calent (solell) |
| Pendent | el foc puja |
| Vent | bufa a favor |

> 0/3 fora d'alineació · 3/3 plena alineació (comportament màxim).

### Energia d'un impacte {formules T32 §3.2.6}
| Fórmula | Expressió | Notes |
|---|---|---|
| Energia cinètica | $E_c = \tfrac{1}{2}\,m\,v^2$ | La velocitat va al quadrat: el doble de velocitat, 4 vegades l'energia |
