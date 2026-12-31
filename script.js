(() => {
  'use strict';

  const reducedMotionMQ = window.matchMedia('(prefers-reduced-motion: reduce)');
  let reduceMotion = reducedMotionMQ.matches;

  // =========================================================
  // 1. SECTION 1: 3D MINECRAFT SCENE + BUTTON SNOW (Preserved)
  // =========================================================
  const SK = {
    A: "data:image/png;base64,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",
    B: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAbVElEQVR4nO2b2a9l2X3XP2vY45nvOXeqqZ3q7qp2bJI4VhAQHBLZiZQAChJIIAUeeOC/QUi88BgRiYcwKIlEUHCCgyIrgwHbSTy0q4eqdldX1R3OPOxpTTzsU7er3e1yJ23LFuInnXu39tln7d/vu37rN64lBDIEPAAIIMj9tecgwGeAV4AfAw4RgOYcw33gDKiADnAMjBEIJFMcj5E8Upo/dw3rdkQ8IK+u26uAFzyHDiDcBP6phBcCqAAPBPynAO8AFviVX/4ZjgcH/Iff/DwK+Bf/7Oe4mNf8+9//0nPHBtDPskR475cSGEWaA2MZAWOtIUi8k6zwGGAB9IBD4DBOWuyawA6YOod6Rvhn/z979TwaAZ/p9jiqCo6lRAQonOcznZzPbzfMgdl8Toripz95jAqBxWrHdLH+XkO3AATEXtQWCIXH4wkBIuBERtzEc0PAsQyo4MidxwEJ0AUGwMeAA98QRCAjAJJKSf7CuSs4AxKEbTXtQ8h/COEfdvv8RFHyCorD0AKXIZC7mjjP+S9FgSfQOMtmXSKD5NAojAjfa/gWALGf9gAI/Hs4U8AoSRgHmIjAQRShgscJWCOogicYxyiOmBCYKIGTHimhdJonWoEzuD0AAAjZvkPwPo37ToqBawheUJJDLzjOEmQIUBVUUjATAgksiwbJhovVFoKms6pYlPZDASAlFolFYAl4/AfxJdrVG1BYqbAippEaj27BC4EQPI6AF4EgPB5HELTCy6uBnrEx+89zSABBtIB7AQGJF4IgwEuLVS2/Lh7wYLphq1K2KuX+bIONhx8KAP2sJopn/of9Z1mXzOqaPhEySDxwaQ1THFPvWQPeWDpAEBC859LAzFtWCCzPIhq4sjUfQkMb4EkQjJ0nR0C1A+CSwFve8ZjW1ohlyWR0gpcZAU1nOGA2X344AMJeJUVoJ+qp8B4wwIUzPAZiDLXTeAEX3vEIzwWwgr2VlxiVgQycNSUPkZzbvQYArb3m6j1P/7rnGIMLEL+7XQfb7UFVUKgWxLed58t5h8+vd1yCkOsiLInp9cc4CYvVkmL7IQEYBE8EpLBX6JbpCsiBrfUsaI0drsIjmeFZAcu9WFtghScqCwSCFYEtjgD0gTi0BlPtAXaAwdMA8/07TyAk++8t8M5eIVfAF7cbDrUkci1Yj4A/Xu+u3Ov55ZmQl2ehop24Brj8gAU22uvdAsTTa/0LwDCSXJMwSlIImnlT8xDHtraktE9awMhA8A67Z/Sp7xjQusGJ3M+qb0GpcPwtoK80p1JxkCQEAdOm5rH3PA6Ob1kfcuBXOhmnUqI8PPbwX8tdWOxBs8BXrecwjcF6vmYtitZLnULoA7/c7XKMRMjAmTX8QVGFLZABL/cTHq7rK1N0G8JxnvKwqNCvAAfGcwuYhBqC48waYuV5rKEMEUUcIYMlVhItNRvrKJzAYOgYw0jAoYdjpQGP8o6a1opLYOIsLzjLOICVcGlqeqGNH0rg050On6wKXlAS6SXD4Cl6fX5/s2YHvHj9Gj9VV8Teoz18GonTCZfTJ3SAzw66fKKquRkEkYZv1wbV6fJHuy3Xs4SDtMuLSY+jvEvAMatqzpwFHaFvIRkjuUVgQoSXEqk8a62ZRhFv513kYIhZzPFFRRJlEEkW/YyLYsudYsuhNZxYwXWpkEHQwaCA2V5TxsANFGMpMBIyKVHO06eNMEfVjjtCcBgCiICQgpWrqMcDvplkyF6XODjSYscgzVl5CXmH28kLvLRecdc5PkbEkTPkQpAiCU1FSHN+tywQZc114J+8eEDA8fvnD3kAvA1Cj4kYK82h8Iy1xitB5SUDrcnTBCZjqm6HXr8Hjx6j8y55twtpjF9FpMLTr2tGBsZSIryHEFH6gHAWgWCkYyZCMUo0TgDCY6wjMu1yGquIw+A4ynIIktI0nEaSM63pDwekwxGTboZ69Ji8P2ScdeinOcViwcRUTOqaAwfXsoRYOEIo2UnFNFLYCga9AXazQuc5QTkc0BtmsCyRAYfAIbEoHNBmBrKdDFQQ/MfP/3f+5W//Z86U5Q2z4Z//7m/xG//zD1FC84yTb3218ATRBlSt7ZB4IQlCvhsDhDYqDAgsMY4I4WOUV/tVrwBNQKNVym/+yZ+Jf/Vbv82MwIPdhl/7nd/iN/7sj4XUAmKHCw1aSCIR4V1ABBDOokJrK/qHPZbAvJOx7OTMgcmoD4CeYsFZ+oAQgcZJFt6xlJraObBn/NqnP81PExhLSbnd8m8/91m+6gXhckZtGtbWsnCeTLcma2YdFx6mQMDhjKGDBTxGwsw0TJ3nHCjw7JynGzyirPFCMhfwjrVMrWUxnfGrd348/Otf+BzX45Ris+XffPZz/KNXXglnyykXVcljU3PTCXLr8K5mLuFt73gcZJusHfZ4eB9+/c/+tA2cgNHkEB6cox/Q+nEBbPDgAxfGMRUeV9e8TIfDmeOaqfn4wQE7r3nyzhk7KRh7MLuSOYqLfeQXROAiwMO9DfDABodCUARJcHDhPA9bV8f/wfLpPEEVhkq2TvLN4HktSvmj2YwG+IR6gZOi4uNxxKYOfHu9op+l/Mmjc6bA4HDCG/M5XmuEEjxwhq92Ovzeesvp7WMWdcXf+MyneOOb3yLSCR97+UWmmy0/8fKtoF8TglGk2EjPJI4RXrMOFQtr2QJ2tyNOUqZKcm9dELxnah07AStjWQM7pSml5CBRIA3r4FiaFlgP1AQapeglCic0awJb07AAauBLmx1ZljFTMRLPI+/5g+WG1d6T/K93vs3tpE/iPF5L3ioK/vflFLlfLI8vp1wH3sJQpDlvSMXvrbe8CeLN++f83N/5iaBGI74xKwWUvPwzkxB5wV/+xT0hDiE8u/JuHx3TTKe8KBVpJ+ftWBONJyQusJpNeXs+w+4Zd7ybOsX7z0/eyLne7cDDJaHweCGxnYR5JDGdFJ908fMFd40nrUpqHVhFMedxl3h8zFfu/SU1bZDV0AZnOTDc+/1f/cXPooZ9HtUN5mLO8NXXeMEY4mLNJfCFvWat9r9/GnE7wXuiXfbf6TkRnkDAgoRdcCQExs6RViWLzgHr4LDOs4k051dGT6KExAe7H8wTCUh9ja0EY+8geHxw2JDwWrFlG0GUd6FpGO9qrgdLZmBuA28aQd2reChifLB7QwrIiKVzrPdQX968QX80RK225MYTVqv2vUmEV4qLouIMSRDtcrrKikObTLWhub+qU2hEy6hSghACtmpQvs33VZShZKCfp7AXVhLw+1TOBX8FgpBt0ugaINKUpae71xIlJAqN8IJgDLEArSXe7KtEDmTi0bHF0SBUO/POgfetN1E6wllDJBKElS2v3tHt5WjnKJqCZW2oaT2REHqv263ICt1e7bNQ79ualBbBk8dQNy1Ut25cwz30DKxhIAVvnZ+jfEBrTXe15ohAQ6BEUAqJC6adqD3Sw+GYo8GAfNUQLUsU0BjDYTcjGx8gekN2laVOHFXTEAWDlIFbuSJowyqAcW0iZoEyOEDi/V4Dzs6ZHB+x3ayhLFl6T5ASnXfwnZzyyQVCtsm7821hRuwVv0302ntBeFwA8cI4CgcHQyaHY+699hZW5AzWBT+vIC0qFpFkbduHB1FC4g3NaMDXk5T7VYlSEfPpgiSKOegmHHViTuqSVzYld4LiVMTU4yG/WZxxfnzItJRs1hWdquZaL6Gjt9wed7kWJ9SzBf0kwY9GfK2oeL20dK7fpT++hjIl6+UKFcV0ej2enJ/htjvm99+i2CyJAJmlHN39ONnkgNGgz3K55gtf+KMr4Vvx98ZgH6vo2BtuHvYYDXLeChWDTp+XDm/SnV0Q+xqnNDJ4ggsMI03iLDaG40FM1YupjAQvkAh6nQwvao6vXaf5i1epvcFQYRNBoKHf7zGvK4zUbLqaiwwmWUY06XFNJJw9eIc83jE6nXCpI97ebrEXZ1gDwVvCekWNoFMOGS2WLFYresMBjfBEStLLM8R0RmRqbLHGFBUKT1uZfJrkPw3G2qWgj3rw4Ov3+XaA455gubxgUcyZSbAEKmDt2xJWoR1KOLBrtvM129JRyg6bwoIP4CuODnLSQYesmyNqx6yuWbkKl8eMRgd8+VtfY9cEynJLdDzg/MGKz/34x0l0zHnzKk0EJ4eHdOsdp7ua7TvnDEuLDY5yuSBXiv5izu0GdkXBQ1+SuQYdBENTc01nRKZiuVuwbhpSPNXe8Pm9CQjBX4Gg//Ev/QMGgwGxVGxmC9bnU26ODnj1i19k05QsZM7alHgcMo1JnGc0HPKx68f87PiYf/c7/4N6X+dc7xy3bp8ybxpuvfIyZ1//OjXQ4Lj5iZ/iz88vUUlKvVkSxRprLVrC5XzDOM95vIZtASerNStn+MqXn/CZYcoLmWNRlgxDwNclhz7QmRUkNKxoXbIi0GlKBpR0tCIb99h5TwxUew8i90C8+xf0F37niwx7fcajHvM3H3A7jinTlLu7wKpWfLPasPSOHVBfrjlJIrqhpto84rXqTQ7THNM4vLfkeZdF0fDQeY46KWeR41N/82WKJONPLxc8KRoa51FKIYJF+IADpusNF01DmkAvgfWq5FFVoIB0WTG0c9ju2O5nMdU1YxGRB812X2lSwCGKQzx9FfPOdEUWadReWPWu8l9VqYIAPdxZcrfF7yoOm0C2XTMYKor5Bg8cRAlWStbWMACyypBWO5SSDEXg6OiIVVkiJfRGQ86nC+JuwhtnD/nbH3+ZR6+/zmWQzLsH7JxiNBwjgkSrQK+TsVkUXMx2nKYFvRQ6acT5dMm5abO2oYbTSJPHMcumIgLyEDjpdphuthxEKcEYBIqhUBzgGEiJkjGlUGhMG6KH91biw94d6ru2QjcGXwe2ZVvCXuwLEQvaACe1hgQ40jHHXjPJerjgSSLNA+NRscK4BhFLBoMRx2nEnabi9mrHLWKK8YRGZexqh/AO6R0uCJTO6B8eU9VQLKYcAeu1YemX1L0j8nRHUzVslwvKfRR3DIzjjExJ1gSwBnBoPFEIxAJy58mQLJBtmU+0kSABRHi3BwKghQ/0uz22ZUEWG2ggDHqY2uCMZRcCtRdIHyiVYG4drq7wzjEzgjDq4YNASkldlDw+u2QQRWhvoLKcDA755q7iweUTHsuImzdfQCiFFIKqsRxfv8GtRHF6DsnsnNHpAY0NTI5OIRkwPDsnc5aIgC0LtHForVkXO4LwqBBI9xZNCYGRFqcjIi/Rch/vXVUHJeEqJRetBtzzmiOZsqXGIDg5GhD3+9ROsVpuuWxKlsZQq0AuLMMkoZ9IpICHtuad3ZbZrkBLT4Rk0uvRR9Izgneml5zFMW9pSXx0RFoHnkxn7HY7pHBt1KcNu05GXZSoCvTG4hw0mx3FcsWyKpnbgNQRlQksgI2rCdZRBI8Qbb/QAEY4zpyncTXBSR7Zfejrn511vw+I2vK8roYHbHRM3O1hTc2mrnjzjSUKSRAJq1AyBQpgoBwqT4gHA/JM4ZYLNk/mRIBwsLmYEUXQSM1aZFQEpmdzojs32Dx5Ql07fJAE067GerXEULEoBfOmZHCUc7leY3RMsZ2xWM65MJAKTWgcFa1Vt2VDL4qZN65V79AatkYGgodSQt0YNkK1ydBVD+LdQo146gZX1YZhIhk3Na5pqym3btxkVTSsNztOdI8T00aEyXCANI7IeXKRkbnA3/3USzzaLoiUZtTrgq15eXRE+ZU36HTHHGM5n57ziz9zl7e2G6yJKHY13jsG/S6RsNwYptzuKI77GTcQPFoXREVgfdilejhjFXeRXuM3K9JyTawE/bzLbrFkGUXsmrpNdnRCZkv6UYci1KQIqFwb9e37is+mghLQfjjgcbkjCuCday1+3bBpGmoF3SSmCp5lUxHXhnK7oe89WyF5Z7kiH8Qsl0uEEOA9KljO1JpVMKyDgrqmkI50uWS+mqPlgNl0iQsegUe4Bh06CJmyiCXOOdaN4Xy5Y7EsCCEwr2pCaEhFoI/AJDkza7gENkIwDW0qvnKeLpJKagrleOwszZUGvL8B8zQwAtrGxNObz2SQfOL2S3zt/hvMv2cn7/002nubv85vvxt96nASytWKcX/Im9NLRr0uw8khdVkRTMPZbHaV8xe0/YnmOeM9bQZxtmfylVdeCc45Xn/9dQHwbW/D4Md+jNyY0Ol0uHfv3ocWZvF9FPwpXcQJvdsv8q3LS2YgmigOLooginDO8WQ2+853PrcLqb/zxnQ6bdV5T1VVMRqN2O12WPvhWs4/SMrzHGstcRwDcHp6SlmWeO8piuKvPJ78zhtRFL0HALlvd41GI4bD4V+T7e8fLZdLoG3JQ1vYWK/XGGPI8/yvPN73XUW/33R0dBR6vR7GGJxzOOcQQpAkCW+99dYH8n94eBiyLMNay+PHj587/vuWwI8axXFMHLeeRkpJFEVEUcRut/vA509PT0MIgSiKyLLse47/viXwo0YHBwc458iyjE6ng1KK3W7H4eHhBz7f6/XodrskSXJVRnse/cgvgcPDwxBF0ZUwSimMMVxcXHxY3p/rBX7kAfg+0HMB+JFfAj9o+v8A/LAZ+GGTPj4+DnEcY60lyzLu37//Hrtw586dMJvNroKMhw8f/j9lN8S1a9cCQF3XHB8fU9c13nuccyilcM5hraUoCobDIU3ToLUmz3MuLi6Yz+c/UECuX78eoijCGIPWGmMMQgiqqkJKSZZlRFHEer2m2+1SliV5nlNVFUmS8ODBg+eOLw8ODhgOh3Q6HcqyRAiBUoqqqijLkqZpyPOck5MToA1BtdYsl0u63e4PUnagdXtN0yClpKoqsiy7moQ4jtse4T5HqesapRTe+6uA6XuRDiHgvcdaizGGpmk4PT29Sn6UUgghKIriKrh4mnS4q43QPzi6IRVaBnbbDaQ5hXUkSULTNHQ6HV577bX3aODh4WGo65rBYIBS6rsNe0XPVd+bN2+GEAJJkvDmm29+8LNaBpxHBkGPwOdOblBVFfdMgzg5opGB3nCEDordesXrr3+rPVUQ2iZl27F9t13187/w9zgYDRgNhqizcxZf+EM+FidEseIM+G/z2b5Ff7Xh+n183blzJ9R1zWq1Ik1ThsMh1lqcczx48OA9zz83F7DW0u/3qaqKu3fvBu/9VZ3gitzTcFOS4lCLOaEuqIF6HWGVwgtJSsTl5SVSKbx1e/QDUqp3Q1YhOJwctOFsp0unt2UQJ1yvK8y2Yr5vcgqpUdJ/1/Q8hIBzjmvXrnF+fg7Adrvl7OzsfWA9F4BOpwPAbrf7rsmHCCCFvio4KR1QdVuF8TgOugMGvT7BQRiPWC5nKCXwLqBFQHiL3u9N8B6wBuEsyICINcvdigmQJzG9OCVs1oTQCv/ddtxPp1OUUiRJwmQyIYTAaDRiNBqFV1999cNrgDEGpRTT6VRcv3495HnOdDp9zzNDIAoWT3t0ZiADMoVxllMP+mwXc2Lv8QKKzaZtTrjAwR68HdC4VgwFbNbL1vsowWI2RUzGLL3joir5dl1QAkgJDsS+4/OdlGUZ3nsWiwWTyeQKFK3fL+5HdmF/v9MNnbKg8p5JphiUDvopv2css06H1Dvuvvwii8WK88WMMgRuZTmf2Fa4xvBVAffrBh8Ug8GAF27eYHQwIB8c0KyXdKuSk0EXaxsWZc1apnQnJywXlywWC7781a+8R4a7d++G9XqNUopOp0NRFFRVxWQyoa5rQgg0TUO32+XevXviI9UDJhCGWUxcbukk0FXQy8B1M17qdkm9YTM953SUkviK+eWOwfiAG1nO9SBY1w3XOx2MiggoDjpdossLoqZGNQ6z2TK1BnREwLBYLBAkhMaiFzPU9v3ngu7duyc++clPhs1mc3XvaSWraRq89zRNgzHtzpaPBMAUxHmwQSsIDgYRLDy47QIrSup1xekQvvGlL2EN3DxIOL+cskyXPHGtS+2UFTeqmiAEY+E4cJ6es5RlTTObEScZybogVgG/XCIizWi95la1YxEcb0D4zqqzMQYpJavVijzPWSwWDAYDtNbUdU0cx/T7fS4uLj56RUh1cprtBu0DvbyDLgtOTibc/umf5LLckE/6dAZ9lEyZTudsNivK6Zr6nRmFWVOu1nRo9wPFjeEIyHYlbmSJg8dWO7JgGedd5tZTuYqeaRgWbZCWfgBP9+7dE9euXQudTof5fH5V5/TeXxVYnnqej2wDfjaPgy4aDoAbSnE7jeklCXLQ48FmxYNqx8nLd5gtC1azKR0sJ3lOVhh8Y5nXFZt9a2sI3JWaHMHUG5a0fYpUwTBLWGxrLNARcKxi3pGSX2+qq8MVfx36yBowQDOgYSgVAy9wu5KoCcRo0vmG0yzFPJyS1I6D0pDahk5h6NpAQWAiQQdwEkZK0DFw2u0SFUv6vj0TlMeSSZagt3W7aUIpxnHKMgTEfgPMDwWACYTrSURegPaBSEdsrSWYinzjsASisqRnLL04pXGOTpQwyXMyb5hvt8yQNHiMh65Q5MBAKUScsqhKKiCUnl213QMOgzgm1qDcuxsefygASNqzP0ZAEyRIQZ4kyDxFxynq8pJISaI0IY5j6qpg5wKuKtDWYgKY4N89rBUCu0hzjkX3etTWMBKaPM0QBKJyh3QOj6BqaqxWfNRsRJ+cnITJZHKVPn7jG994z3oaj8eh2+1eJUXP5gQXIB6qEKRqN0qOlOJar0+caEIcsXVDHm93aK0ZxBFzJamDp9/pI4LHr9ccSYEyjhhoIsVrBERwJDJgI02/tIxke5SntoYAFMaiRGBjxUc2YtqY1r+GEBBCMBqNwvHxMUII6rqmrmu63S7T6ZQ0TXnppZfC04CiKwIX8yc4CykWyi3aGRbOkseKbdkgspQo77BRikWSEqcp0ekpRbmjNJa+c2DK9gBW8KwaS5JmzFdbpHWUWAoDqPZ8UQewxtCJJavKcOfWTaqqDuPxmMViwXA4ZDabMRqNiOP4ygs8dYHQdr+apml3qR0fH3NxcXHVbBiNRlRVhRDiKtder9cMBgOklEgp2W63DIdD5HbD0fCYLiuOrKcnI4wWZEmXYRazubwkNh6qivvegxRoB0njacqaPNI4obGUCCBXgusCjuKUpfVspWKVJyw6GVGSYuYLOoUhltDvpPT1u/WKxWKBUorNZoMQgtVqRa/XI8sy6rq+Kp4IIVrBtWY0GqGdcxwfH3N+fs5oNMJ7TxzHOOfYbDY45+h2uwghODs7Yzgckuc53nvyNIPNFltURCGQR4LLssIZTeZTfGWRQFhtCGlE0Jr1YsUwzqjLDav1CmT87pb70jAExHxJ5CwljlUesy4doarJrSW2NT0UOzbsGs+bxTmPnnGDt2/fDk3TXFWJlFLkeY5S6krTR6PRlUb8Xw1HxtU8fkkVAAAAAElFTkSuQmCC"
  };

  const cv = document.getElementById('c');
  const isMobile = window.innerWidth <= 768;
  const R = new THREE.WebGLRenderer({ canvas: cv, antialias: true });
  R.outputEncoding = THREE.sRGBEncoding;
  R.toneMapping = THREE.ACESFilmicToneMapping;
  R.toneMappingExposure = 1.15;
  R.shadowMap.enabled = true;
  R.shadowMap.type = THREE.PCFSoftShadowMap;

  const S = new THREE.Scene();
  S.background = new THREE.Color(0x0a1330);
  S.fog = new THREE.FogExp2(0x14224a, 0.011);

  const cam = new THREE.PerspectiveCamera(36, window.innerWidth / window.innerHeight, 0.1, 700);
  let baseCamZ = 50;

  function size() {
    const w = window.innerWidth, h = window.innerHeight, aspect = w / h;
    R.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    R.setSize(w, h, false);
    cam.fov = aspect < 1 ? 48 : 36;
    cam.aspect = aspect;
    cam.updateProjectionMatrix();
    const tanHalfFov = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2));
    baseCamZ = Math.min(85, Math.max(50, 16 / (tanHalfFov * Math.max(aspect, 0.4))));
  }
  window.addEventListener('resize', size);
  size();

  const L = c => new THREE.MeshStandardMaterial({ color: c, roughness: 1, metalness: 0 });
  const E = (c, i) => new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: i, roughness: 0.6 });
  function box(w, h, d, m, x, y, z, sh, scene = S) {
    const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
    b.position.set(x, y, z);
    if (sh) { b.castShadow = true; b.receiveShadow = true; }
    scene.add(b);
    return b;
  }

  S.add(new THREE.HemisphereLight(0x7d98e0, 0x1b2440, 0.75));
  const ff = new THREE.PointLight(0xffe2b8, 1.6, 70, 1.4);
  ff.position.set(0, 26, 28);
  S.add(ff);

  const moon = new THREE.DirectionalLight(0xa9c0ff, 0.7);
  moon.position.set(-30, 70, 45);
  moon.castShadow = true;
  const smRes = isMobile ? 1024 : 2048;
  moon.shadow.mapSize.set(smRes, smRes);
  Object.assign(moon.shadow.camera, { left: -45, right: 45, top: 45, bottom: -20, near: 1, far: 200 });
  S.add(moon);

  const glowTex = (() => {
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const g = c.getContext('2d');
    const r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    r.addColorStop(0, 'rgba(255,255,255,1)');
    r.addColorStop(0.25, 'rgba(255,255,255,.45)');
    r.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = r;
    g.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(c);
  })();

  function glow(c, s, x, y, z, o, scene = S) {
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({
      map: glowTex, color: c, blending: THREE.AdditiveBlending,
      depthWrite: false, transparent: true, opacity: o, fog: false
    }));
    sp.scale.set(s, s, 1);
    sp.position.set(x, y, z);
    scene.add(sp);
    return sp;
  }

  const nt = (() => {
    const c = document.createElement('canvas');
    c.width = c.height = 16;
    const g = c.getContext('2d');
    for (let x = 0; x < 16; x++) {
      for (let y = 0; y < 16; y++) {
        const v = 215 + (Math.random() * 40 | 0);
        g.fillStyle = `rgb(${v - 12},${v - 4},${v + 5})`;
        g.fillRect(x, y, 1, 1);
      }
    }
    const t = new THREE.CanvasTexture(c);
    t.magFilter = THREE.NearestFilter;
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(70, 70);
    t.encoding = THREE.sRGBEncoding;
    return t;
  })();

  const gr = new THREE.Mesh(new THREE.PlaneGeometry(320, 320), new THREE.MeshStandardMaterial({ map: nt, roughness: 0.9 }));
  gr.rotation.x = -Math.PI / 2;
  gr.receiveShadow = true;
  S.add(gr);

  const snowM = L(0xe6eeff);
  for (let i = 0; i < 40; i++) {
    const x = (Math.random() - 0.5) * 160;
    const z = -70 + Math.random() * 50;
    box(4 + Math.random() * 6, 1 + Math.random() * 2.5, 4 + Math.random() * 6, snowM, x, 0.5, z, false);
  }

  function buildTree(x, z, s, scene = S) {
    const g = new THREE.Group();
    const m = [L(0x1d4a36), L(0x245a40), L(0x193f2f)];
    const tr = new THREE.Mesh(new THREE.BoxGeometry(2.4, 5, 2.4), L(0x4a3320));
    tr.position.y = 2.5;
    g.add(tr);
    for (let i = 0; i < 6; i++) {
      const w = 14 - i * 2.3, y = 5 + i * 3.6;
      const a = new THREE.Mesh(new THREE.BoxGeometry(w, 3.6, w), m[i % 3]);
      a.position.y = y; g.add(a);
      const c = new THREE.Mesh(new THREE.BoxGeometry(w * 0.86, 0.9, w * 0.86), snowM);
      c.position.y = y + 1.8; g.add(c);
    }
    const t = new THREE.Mesh(new THREE.BoxGeometry(1.6, 3, 1.6), m[1]);
    t.position.y = 27; g.add(t);
    g.position.set(x, 0, z); g.scale.setScalar(s);
    scene.add(g);
    return g;
  }
  [
    [-34, -14, 1.3], [-46, -26, 1.5], [-22, -30, 1.6], [-8, -42, 1.7],
    [12, -38, 1.6], [26, -28, 1.5], [40, -16, 1.3], [52, -30, 1.6],
    [-58, -12, 1.4], [62, -10, 1.4], [0, -62, 1.9], [-30, -55, 1.8],
    [34, -52, 1.8], [-70, -35, 1.7], [72, -32, 1.7], [-16, -20, 1.1], [18, -22, 1.1]
  ].forEach(a => buildTree(...a));

  const wood = L(0x5a3d22);
  const lampM = E(0xffb347, 2.4);
  const lights = [];
  function post(x, z) {
    box(1.4, 17, 1.4, wood, x, 8.5, z, true);
    box(5, 1, 1, wood, x + (x < 0 ? 2.2 : -2.2), 16.5, z, true);
    const lx = x + (x < 0 ? 4 : -4);
    box(3, 4, 3, lampM, lx, 13.8, z, false);
    box(3.6, 0.7, 3.6, L(0x222222), lx, 16, z, false);
    glow(0xffa83a, 16, lx, 13.8, z, 0.8);
    const p = new THREE.PointLight(0xffa24a, 1.7, 60, 1.6);
    p.position.set(lx, 13.5, z + 1.5);
    S.add(p);
    lights.push(p);
  }
  post(-30, -9); post(30, -9);

  const cols = [0xff3344, 0xffcc44, 0x44dd77, 0xffffff, 0x55aaff];
  for (let i = 0; i <= 22; i++) {
    const t = i / 22, x = -27 + t * 54, y = 15.2 - Math.sin(t * Math.PI) * 4.2, c = cols[i % 5];
    box(0.8, 0.8, 0.8, E(c, 2.2), x, y, -9, false);
    if (i % 3 === 0) glow(c, 4.5, x, y, -9, 0.7);
  }

  function gift(x, z, w, h, c, rb) {
    box(w, h, w, L(c), x, h / 2, z, true);
    box(w + 0.2, h + 0.2, 1, E(rb, 0.4), x, h / 2, z, false);
    box(1, h + 0.2, w + 0.2, E(rb, 0.4), x, h / 2, z, false);
  }
  gift(-19, 6, 4, 4, 0x2a7f4a, 0xffd24a);
  gift(18, 7, 5, 5, 0xb51e2e, 0xf0f0f0);
  gift(22, 3, 3, 3, 0x2f5fb0, 0xff9aa8);
  gift(-23, 2, 3, 3, 0xd9a321, 0xc4202f);

  const loader = new THREE.TextureLoader();
  function tex(u) {
    const t = loader.load(u);
    t.magFilter = THREE.NearestFilter;
    t.minFilter = THREE.NearestFilter;
    t.encoding = THREE.sRGBEncoding;
    return t;
  }
  function fc(g, i, x, y, w, h) {
    const u0 = x / 64, u1 = (x + w) / 64, v0 = 1 - y / 64, v1 = 1 - (y + h) / 64;
    const a = g.attributes.uv, o = i * 4;
    a.setXY(o, u0, v0); a.setXY(o + 1, u1, v0);
    a.setXY(o + 2, u0, v1); a.setXY(o + 3, u1, v1);
  }
  function part(t, w, h, d, u, v, grv, ov) {
    const g = new THREE.BoxGeometry(w + grv, h + grv, d + grv);
    fc(g, 0, u + d + w, v + d, d, h); fc(g, 1, u, v + d, d, h);
    fc(g, 2, u + d, v, w, d); fc(g, 3, u + d + w, v, w, d);
    fc(g, 4, u + d, v + d, w, h); fc(g, 5, u + 2 * d + w, v + d, w, h);
    const m = new THREE.MeshStandardMaterial({
      map: t, roughness: 1, transparent: ov,
      alphaTest: ov ? 0.5 : 0, side: ov ? THREE.DoubleSide : THREE.FrontSide
    });
    const me = new THREE.Mesh(g, m);
    me.castShadow = true; me.receiveShadow = true;
    return me;
  }
  function limb(t, w, h, d, u, v, u2, v2, px, py) {
    const p = new THREE.Group();
    p.position.set(px, py, 0);
    p.add(part(t, w, h, d, u, v, 0, false), part(t, w, h, d, u2, v2, 0.9, true));
    return p;
  }
  function buildCharacter(url) {
    const t = tex(url), G = new THREE.Group(), o = {};
    const hd = new THREE.Group(); hd.position.y = 24;
    const h1 = part(t, 8, 8, 8, 0, 0, 0, false), h2 = part(t, 8, 8, 8, 32, 0, 1, true);
    const hm = h2.material, hid = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false });
    h2.material = [hm, hm, hm, hm, hid, hm];
    h1.position.y = h2.position.y = 4; hd.add(h1, h2); G.add(hd); o.head = hd;
    const b1 = part(t, 8, 12, 4, 16, 16, 0, false), b2 = part(t, 8, 12, 4, 16, 32, 0.8, true);
    b1.position.y = b2.position.y = 18; G.add(b1, b2);
    o.rA = limb(t, 4, 12, 4, 40, 16, 40, 32, -6, 24);
    o.lA = limb(t, 4, 12, 4, 32, 48, 48, 48, 6, 24);
    o.rL = limb(t, 4, 12, 4, 0, 16, 0, 32, -2, 12);
    o.lL = limb(t, 4, 12, 4, 16, 48, 0, 48, 2, 12);
    [o.rA, o.lA, o.rL, o.lL].forEach(p => { p.children.forEach(c => { c.position.y = -6; }); G.add(p); });
    o.G = G; S.add(G);
    return o;
  }

  const A = buildCharacter(SK.A), B = buildCharacter(SK.B);
  A.G.position.set(-10, 0, 0); A.G.rotation.y = 0.95;
  B.G.position.set(10, 0, 0); B.G.rotation.y = -0.95;
  [A, B].forEach((c, i) => {
    c.rA.rotation.set(-1.25, 0, 0.32); c.lA.rotation.set(-1.25, 0, -0.32);
    c.head.rotation.set(0.05, i ? -0.3 : 0.3, i ? 0.04 : -0.04);
  });

  const hp = [".XX...XX.", "XXXXXXXXX", "XXXXXXXXX", "XXXXXXXXX", ".XXXXXXX.", "..XXXXX..", "...XXX...", "....X...."];
  const H = new THREE.Group(), vs = 1.05;
  hp.forEach((r, y) => [...r].forEach((ch, x) => {
    if (ch !== 'X') return;
    for (let z = 0; z < 2; z++) {
      const hl = (y < 2 && x < 4) ? 1.0 : 0;
      const c = new THREE.Color().setHSL(0.99, 0.95, 0.46 + hl * 0.1 + Math.random() * 0.03);
      const m = new THREE.Mesh(
        new THREE.BoxGeometry(vs * 0.97, vs * 0.97, vs * 0.97),
        new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 1.5, roughness: 0.4 })
      );
      m.position.set((x - 4) * vs, (4 - y) * vs, (z - 0.5) * vs);
      m.castShadow = false; H.add(m);
    }
  }));
  S.add(H); S.updateMatrixWorld(true);

  const hands = [A.rA, A.lA, B.rA, B.lA].map(p => { const v = new THREE.Vector3(0, -12, 0); p.localToWorld(v); return v; });
  const hc = new THREE.Vector3(); hands.forEach(v => hc.add(v)); hc.multiplyScalar(0.25);
  H.position.set(hc.x, hc.y + 0.5, hc.z + 1.5);

  const hl = new THREE.PointLight(0xff2a3a, 3, 70, 1.4);
  hl.position.copy(H.position); hl.position.z += 4; S.add(hl);
  const hg = glow(0xff2438, 18, H.position.x, H.position.y, H.position.z - 1, 0.75);

  const N = isMobile ? 1400 : 2200;
  const sp = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    sp[i * 3] = (Math.random() - 0.5) * 150;
    sp[i * 3 + 1] = Math.random() * 60;
    sp[i * 3 + 2] = -70 + Math.random() * 115;
  }
  const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(sp, 3));
  const snow = new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xffffff, size: 0.42, transparent: true, opacity: 0.9, depthWrite: false }));
  S.add(snow);

  const st = new Float32Array(900);
  for (let i = 0; i < 300; i++) {
    const a = Math.random() * Math.PI * 2, e = 0.15 + Math.random() * 1.1;
    st[i * 3] = Math.cos(a) * 300; st[i * 3 + 1] = 60 + Math.sin(e) * 200; st[i * 3 + 2] = -Math.abs(Math.sin(a)) * 300 - 60;
  }
  const sg2 = new THREE.BufferGeometry(); sg2.setAttribute('position', new THREE.BufferAttribute(st, 3));
  S.add(new THREE.Points(sg2, new THREE.PointsMaterial({ color: 0xcfe0ff, size: 1.4, fog: false, sizeAttenuation: false })));

  let section1Active = true;
  const clk = new THREE.Clock();
  function frame3D() {
    if (!section1Active) return;
    const t = clk.getElapsedTime();
    if (!reduceMotion) {
      const p = sg.attributes.position;
      for (let i = 0; i < N; i++) {
        let y = p.array[i * 3 + 1] - 0.045 - (i % 5) * 0.006;
        if (y < 0) y = 60;
        p.array[i * 3 + 1] = y;
        p.array[i * 3] += Math.sin(t * 0.8 + i) * 0.004;
      }
      p.needsUpdate = true;
      H.position.y = hc.y + 0.5 + Math.sin(t * 1.6) * 0.35;
      H.rotation.y = Math.sin(t * 0.7) * 0.12;
      hg.position.y = H.position.y;
      hl.intensity = 3 + Math.sin(t * 3) * 0.4;
      hg.material.opacity = 0.7 + Math.sin(t * 3) * 0.08;
      lights.forEach((l, i) => { l.intensity = 1.7 + Math.sin(t * 5 + i * 2) * 0.12; });
      [A, B].forEach((c, i) => {
        c.G.position.y = Math.sin(t * 1.6 + i) * 0.12;
        c.head.rotation.x = 0.05 + Math.sin(t * 1.2 + i) * 0.03;
      });
      cam.position.set(Math.sin(t * 0.18) * 3, 23, baseCamZ);
    } else {
      cam.position.set(0, 23, baseCamZ);
    }
    snow.visible = !reduceMotion;
    cam.lookAt(0, 19.5, 0);
    R.render(S, cam);
    requestAnimationFrame(frame3D);
  }
  frame3D();

  // Section 1 Snow Overlay
  const section1 = document.getElementById('section-1');
  const heading = document.getElementById('question-heading');
  const btnYes = document.getElementById('btn-yes');
  const btnNo = document.getElementById('btn-no');
  const canvas = document.getElementById('snow');
  const ctx = canvas.getContext('2d');

  const DEPTH = 10, MIN = 1.5, REGROW = 0.015, STEP = 4, WHITE = '#e8e8e8';
  let W = innerWidth, H_2d = innerHeight, maxBall = 65, flakeCount = 110;
  let flakes = [], balls = [], crumbs = [];
  let start = null, didDrag = false, suppressClick = false;
  let held = null, pressed = false, mx = -999, my = -999, px = -999, py = -999;
  let lastTapTime = 0, lastTapX = -999, lastTapY = -999;

  const yesSurface = { el: btnYes, pile: [], rect: null, active: true };
  const noSurface = { el: btnNo, pile: [], rect: null, active: true };
  const surfaces = [yesSurface, noSurface];

  const rand = (a, b) => a + Math.random() * (b - a);
  const full = i => DEPTH + Math.sin(i * 0.11) * 1.2 + Math.sin(i * 0.047 + 2) * 1.0;

  function newFlake(y = -5) {
    const r = rand(0.6, 1.9);
    return { x: rand(0, W), y, r, speed: 0.25 + r * 0.3, phase: rand(0, 6.28) };
  }
  function syncSnowConfig() {
    const small = Math.min(innerWidth, innerHeight) <= 768 || innerWidth <= 768;
    flakeCount = reduceMotion ? 0 : (small ? 45 : 110);
    maxBall = small ? 34 : 65;
    flakes = Array.from({ length: flakeCount }, () => newFlake(rand(0, H_2d)));
  }
  function initSurfacePile(s) {
    if (!s.active) return;
    s.rect = s.el.getBoundingClientRect();
    const len = Math.max(2, Math.floor(s.rect.width / STEP) + 1);
    s.pile = Array.from({ length: len }, (_, i) => full(i));
  }
  function resizeSnow() {
    if (!section1Active) return;
    const small = innerWidth <= 768;
    const dpr = Math.min(window.devicePixelRatio || 1, small ? 1.5 : 2);
    W = innerWidth; H_2d = innerHeight;
    canvas.width = W * dpr; canvas.height = H_2d * dpr;
    canvas.style.width = W + 'px'; canvas.style.height = H_2d + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    surfaces.forEach(initSurfacePile); syncSnowConfig();
    balls = []; held = null;
  }

  const colAt = (s, x) => Math.round((x - s.rect.left) / STEP);
  const onSurf = (s, i) => s.active && s.rect && i >= 0 && i < s.pile.length;
  const surfBase = s => s.rect.top + 3;
  const surfTop = (s, i) => surfBase(s) - s.pile[i];

  function scoop(s, x, half, strength) {
    let taken = 0;
    for (let i = colAt(s, x - half); i <= colAt(s, x + half); i++) {
      if (!onSurf(s, i)) continue;
      const t = Math.max(0, s.pile[i] - MIN) * strength;
      s.pile[i] -= t; taken += t * STEP;
    }
    return taken;
  }
  function dump(s, x, area) {
    const c = colAt(s, x), n = 10;
    for (let k = -n; k <= n; k++) {
      if (onSurf(s, c + k)) {
        const w = (1 + Math.cos(Math.PI * k / n)) / 2;
        s.pile[c + k] = Math.min(DEPTH * 1.8, s.pile[c + k] + area * w / (n * STEP));
      }
    }
  }
  function grow(b, area) { b.r = Math.min(maxBall, Math.sqrt(b.r * b.r + area * 0.9 / Math.PI)); }
  function smash(b) {
    const n = balls.indexOf(b); if (n < 0) return;
    balls.splice(n, 1); if (held === b) held = null;
    const count = Math.round(16 + b.r * 0.8);
    for (let i = 0; i < count && crumbs.length < 180; i++) {
      const a = rand(0, Math.PI * 2), v = rand(1, 6.5);
      crumbs.push({ x: b.x + Math.cos(a) * b.r * 0.6, y: b.y + Math.sin(a) * b.r * 0.6, vx: Math.cos(a) * v + b.vx * 0.2, vy: Math.sin(a) * v - 2, r: i < 6 ? rand(b.r * 0.12, b.r * 0.25) : rand(1, 3.2), life: rand(45, 85) });
    }
    for (const s of surfaces) { if (onSurf(s, colAt(s, b.x)) && b.y < surfBase(s) + 20) { dump(s, b.x, b.r * b.r); break; } }
  }
  function burstSurfaceSnow(s) {
    if (!s.rect || !s.pile.length) return;
    for (let i = 0; i < s.pile.length; i += 2) {
      const x = s.rect.left + i * STEP, y = surfBase(s) - s.pile[i] * 0.5, pieces = s.pile[i] > 4 ? 2 : 1;
      for (let k = 0; k < pieces && crumbs.length < 220; k++) crumbs.push({ x: x + rand(-2, 2), y: y + rand(-2, 2), vx: rand(-2.4, 2.4), vy: rand(-4.2, -0.8), r: rand(1.4, 3.2), life: rand(40, 80) });
    }
    s.pile = [];
  }
  function makeBall(x, y, r) {
    const shape = Array.from({ length: 12 }, () => rand(0.95, 1.05));
    const b = { x, y, r, shape, vx: 0, vy: 0, angle: 0 };
    balls.push(b); if (balls.length > 8) balls.shift(); return b;
  }
  const ballAt = (x, y) => [...balls].reverse().find(b => Math.hypot(b.x - x, b.y - y) < b.r + 10);

  addEventListener('dblclick', e => { if (!section1Active) return; const b = ballAt(e.clientX, e.clientY); if (b) smash(b); });
  addEventListener('pointerdown', e => {
    if (!section1Active) return;
    mx = px = e.clientX; my = py = e.clientY; pressed = true; didDrag = false; start = { x: mx, y: my };
    const hitBall = ballAt(mx, my), now = performance.now();
    if (hitBall && now - lastTapTime < 340 && Math.hypot(mx - lastTapX, my - lastTapY) < 32) { smash(hitBall); lastTapTime = 0; held = null; return; }
    lastTapTime = now; lastTapX = mx; lastTapY = my; held = hitBall;
  });
  addEventListener('pointermove', e => {
    if (!section1Active) return;
    mx = e.clientX; my = e.clientY;
    document.body.style.cursor = held ? 'grabbing' : ballAt(mx, my) ? 'grab' : '';
    if (!pressed) return;
    if (Math.hypot(mx - start.x, my - start.y) >= 8) didDrag = true;
    if (held || !didDrag) return;
    for (const s of surfaces) {
      const i = s.active && s.rect ? colAt(s, mx) : -1;
      if (onSurf(s, i) && s.pile[i] > MIN + 2 && my > surfTop(s, i) - 26 && my < surfBase(s) + 28) { held = makeBall(mx, surfTop(s, i) - 6, 6); break; }
    }
  });
  function release() {
    if (!section1Active) return;
    if (didDrag) { suppressClick = true; setTimeout(() => { suppressClick = false; }, 60); }
    held = null; pressed = false; didDrag = false;
  }
  addEventListener('pointerup', release); addEventListener('pointercancel', release);

  function findLandingSurface(b, oldY) {
    let best = null;
    for (const s of surfaces) {
      if (!s.active || !s.rect) continue;
      const i = colAt(s, b.x);
      if (onSurf(s, i) && b.y + b.r >= surfTop(s, i) - 1 && oldY + b.r <= surfBase(s) + 8) { if (!best || s.rect.top < best.s.rect.top) best = { s, i }; }
    }
    return best;
  }
  function updateBalls() {
    for (let n = balls.length - 1; n >= 0; n--) {
      const b = balls[n], oldY = b.y, oldX = b.x;
      if (b === held) {
        b.vx = b.vx * 0.5 + (mx - px) * 0.5; b.vy = b.vy * 0.5 + (my - py) * 0.5; b.x = mx;
        let snappedY = null;
        for (const s of surfaces) {
          if (!s.active || !s.rect) continue;
          const i = colAt(s, mx);
          if (onSurf(s, i)) { const ground = surfTop(s, i) - b.r; if (my > ground - 26 && my < surfBase(s) + 42) { snappedY = ground; break; } }
        }
        b.y = snappedY !== null ? snappedY : my;
      } else { b.vy += 0.45; b.x += b.vx; b.y += b.vy; }
      const hit = findLandingSurface(b, oldY);
      if (hit) {
        const { s, i } = hit;
        if (b !== held && b.vy > 13) { smash(b); continue; }
        if (b !== held) {
          b.y = surfTop(s, i) - b.r; b.vy = b.vy > 3 ? -b.vy * 0.2 : 0;
          const l = Math.max(0, i - 5), r = Math.min(s.pile.length - 1, i + 5);
          b.vx = (b.vx + (s.pile[l] - s.pile[r]) * 0.003) * 0.985;
        }
        const moved = Math.abs(b.x - oldX);
        if (moved > 0.2) grow(b, scoop(s, b.x, Math.max(10, b.r * 0.7), Math.min(0.8, moved / 8)));
      }
      b.angle += (b.x - oldX) / Math.max(b.r, 1);
      if (b !== held && (b.y + b.r > H_2d || b.x - b.r < 0 || b.x + b.r > W)) smash(b);
    }
    for (let i = 0; i < balls.length; i++) {
      for (let j = i + 1; j < balls.length; j++) {
        const a = balls[i], c = balls[j], dx = c.x - a.x, dy = c.y - a.y, d = Math.hypot(dx, dy) || 0.01, o = (a.r + c.r - d) / 2;
        if (o <= 0) continue;
        a.x -= dx / d * o; a.y -= dy / d * o; c.x += dx / d * o; c.y += dy / d * o;
        const t = a.vx; a.vx = c.vx * 0.8; c.vx = t * 0.8;
      }
    }
    px = mx; py = my;
  }
  function drawPile(s) {
    if (!s.active || !s.rect || !s.pile.length) return;
    const n = s.pile.length, top = [], bottom = [];
    for (let i = 0; i < n; i++) {
      const x = i === n - 1 ? s.rect.right : s.rect.left + i * STEP, d = Math.min(x - s.rect.left, s.rect.right - x);
      const taper = Math.min(1, Math.sqrt(Math.max(0, d) / 14)), drip = Math.min(1, s.pile[i] / DEPTH) * (1.8 + Math.sin(i * 0.13) * 1.1);
      top.push([x, s.rect.top - Math.max(0.5, (s.pile[i] - 2.5) * taper)]);
      bottom.push([x, s.rect.top + 1.5 + drip * taper]);
    }
    const pts = top.concat(bottom.reverse()), mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
    ctx.fillStyle = WHITE; ctx.beginPath(); ctx.moveTo(...mid(pts[pts.length - 1], pts[0]));
    pts.forEach((p, i) => ctx.quadraticCurveTo(...p, ...mid(p, pts[(i + 1) % pts.length]))); ctx.fill();
  }
  function dot(x, y, r) { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); }
  function drawBalls() {
    ctx.fillStyle = WHITE;
    for (const b of balls) {
      const pts = b.shape.map((s, i) => { const a = b.angle + i / b.shape.length * Math.PI * 2; return [b.x + Math.cos(a) * b.r * s, b.y + Math.sin(a) * b.r * s]; });
      const mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
      ctx.beginPath(); ctx.moveTo(...mid(pts[pts.length - 1], pts[0]));
      pts.forEach((p, i) => ctx.quadraticCurveTo(...p, ...mid(p, pts[(i + 1) % pts.length]))); ctx.fill();
      ctx.fillStyle = 'rgba(140,155,175,0.22)';
      for (const [a, d, r] of [[0, 0.55, 0.17], [2.3, 0.5, 0.12], [4.1, 0.65, 0.09]]) dot(b.x + Math.cos(a + b.angle) * d * b.r, b.y + Math.sin(a + b.angle) * d * b.r, r * b.r);
      ctx.fillStyle = WHITE;
    }
  }
  function animateSnow(t) {
    if (!section1Active) return;
    ctx.clearRect(0, 0, W, H_2d);
    for (const s of surfaces) {
      if (!s.active) continue;
      s.rect = s.el.getBoundingClientRect();
      for (let i = 1; i < s.pile.length - 1; i++) s.pile[i] += ((s.pile[i - 1] + s.pile[i + 1]) / 2 - s.pile[i]) * 0.15;
      s.pile.forEach((h, i) => { if (h < full(i)) s.pile[i] = h + REGROW * (0.5 + Math.random()); });
    }
    if (!reduceMotion && flakes.length) {
      ctx.fillStyle = 'rgba(255,255,255,0.65)';
      flakes.forEach((f, n) => {
        f.y += f.speed; f.x += Math.sin(t / 1400 + f.phase) * 0.25;
        let landed = false;
        for (const s of surfaces) {
          if (!s.active || !s.rect) continue;
          const i = colAt(s, f.x);
          if (onSurf(s, i) && f.y >= surfTop(s, i) && f.y - f.speed < surfTop(s, i)) { if (s.pile[i] < DEPTH * 1.5) s.pile[i] += f.r * 0.1; landed = true; break; }
        }
        if (landed || f.y > H_2d) flakes[n] = newFlake(); else dot(f.x, f.y, f.r);
      });
    }
    updateBalls(); surfaces.forEach(drawPile); drawBalls();
    crumbs = crumbs.filter(c => {
      c.vy += 0.25; c.x += c.vx; c.y += c.vy;
      if (c.life !== undefined) { c.life = Math.max(0, Math.floor(c.life) - 1); ctx.globalAlpha = Math.max(0, Math.min(1, c.life / 30)); }
      ctx.fillStyle = WHITE; dot(c.x, c.y, c.r); ctx.globalAlpha = 1;
      const hitButton = c.vy > 0 && surfaces.some(s => s.active && s.rect && onSurf(s, colAt(s, c.x)) && c.y > surfBase(s) && c.y < surfBase(s) + 8);
      return c.life !== 0 && c.y < H_2d && !hitButton;
    });
    requestAnimationFrame(animateSnow);
  }
  addEventListener('resize', resizeSnow); resizeSnow(); requestAnimationFrame(animateSnow);

  btnNo.addEventListener('click', e => {
    if (suppressClick) { e.preventDefault(); return; }
    noSurface.active = false; burstSurfaceSnow(noSurface); btnNo.hidden = true;
    heading.textContent = 'I love you Linnap'; btnYes.textContent = 'I love you tooo'; btnYes.focus();
  });

  function enterMainFlow() {
    section1Active = false;
    section1.classList.add('is-hidden'); section1.setAttribute('aria-hidden', 'true');
    document.getElementById('scene-wrap').style.display = 'none';
    canvas.style.display = 'none'; document.body.style.cursor = '';
    R.dispose();
    document.documentElement.classList.add('in-flow'); document.body.classList.add('in-flow');
    const mainFlow = document.getElementById('main-flow');
    mainFlow.classList.add('is-visible'); mainFlow.setAttribute('aria-hidden', 'false');
    window.scrollTo(0, 0);
    initWorld();
  }
  btnYes.addEventListener('click', e => { if (suppressClick) { e.preventDefault(); return; } enterMainFlow(); });

  // =========================================================
  // MAIN WORLD (Hero -> Bookshelf -> Iron Golem -> Mine -> Lecterns -> Gallery)
  // =========================================================
  let worldReady = false;
  function initWorld() {
    if (worldReady) return;
    worldReady = true;

    const GALLERY_PHOTOS = [
      { src: 'love-website/images/gallery/winter-1-pumpkins.webp', alt: 'Minecraft winter pumpkins memory', note: 'Warm pumpkin lanterns glowing in our very first snowy world.' },
      { src: 'love-website/images/gallery/winter-2-santa-hat.webp', alt: 'Minecraft winter Santa hat memory', note: 'Matching winter hats and endless laughter in the cold.' },
      { src: 'love-website/images/gallery/winter-3-snowstorm.webp', alt: 'Minecraft winter snowstorm memory', note: 'Even in the thickest snowstorm, I only ever want to stand next to you.' },
      { src: 'love-website/images/gallery/hub-1-portal.webp', alt: 'Minecraft hub portal memory', note: 'Waiting by the portal — every adventure is better with you.' },
      { src: 'love-website/images/gallery/hub-2-tree.webp', alt: 'Minecraft hub tree memory', note: 'Quiet moments under the big tree, talking about everything and nothing.' },
      { src: 'love-website/images/gallery/hub-3-daisies.webp', alt: 'Minecraft hub daisies memory', note: 'Little daisies and soft smiles that make ordinary days feel magical.' },
      { src: 'love-website/images/gallery/adventure-1-rose.webp', alt: 'Minecraft adventure rose memory', note: 'A single rose found along the trail, saved just for you.' },
      { src: 'love-website/images/gallery/adventure-2-forest.webp', alt: 'Minecraft adventure forest memory', note: 'Exploring deep forests together without ever worrying about getting lost.' },
      { src: 'love-website/images/gallery/adventure-3-blossom.webp', alt: 'Minecraft adventure cherry blossom memory', note: 'Under the cherry blossoms at dusk — my favourite view with my favourite person.' },
      { src: 'love-website/images/gallery/extra-1-pinky.jpg', alt: 'Pinky promise L and S', note: 'Our pinky promise — always on the same team.' },
      { src: 'love-website/images/gallery/extra-2-blocks.jpg', alt: 'I love Linna in gold blocks', note: 'Spelled out in gold blocks just for you.' },
      { src: 'love-website/images/gallery/extra-3-hats.jpg', alt: 'Matching holiday hats in Minecraft', note: 'Standing side by side in our festive hats.' },
      { src: 'love-website/images/gallery/extra-4-portrait.jpg', alt: 'Minecraft character close-up', note: 'One of my favourite views in our world.' },
      { src: 'love-website/images/gallery/extra-5-msg.jpg', alt: 'Cute doodle message', note: 'When I miss your messages even for a minute.' },
      { src: 'love-website/images/gallery/extra-6-cozy.jpg', alt: 'Cozy corner together in Minecraft', note: 'Every little corner of our world feels like home with you.' },
      { src: 'love-website/images/gallery/extra-7-daisies.jpg', alt: 'Together behind daisies and cherry blossoms', note: 'Peeking through the daisies under the blossoms.' },
      { src: 'love-website/images/gallery/extra-8-love-art.jpg', alt: 'Saami and Linnap pumpkin fanart', note: 'Saami & Linnap — our little love story.' }
    ];

    // 1. HERO (Cherry Blossom Background + Synchronized Lyrics)
    const heroEl = document.getElementById('hero');
    const heroAudio = document.getElementById('hero-audio');
    const audioToggle = document.getElementById('audio-toggle');
    const audioStatus = document.getElementById('audio-status');
    const vinylDisc = document.getElementById('vinyl-disc');
    const enterWorldBtn = document.getElementById('enter-world-btn');
    const heroLyricsStage = document.getElementById('hero-lyrics-stage');
    const lyricsViewport = document.getElementById('lyrics-viewport');

    requestAnimationFrame(() => heroEl.classList.add('is-entered'));
    enterWorldBtn.addEventListener('click', () => {
      document.getElementById('library').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
    });

    /* =========================================================
       WORD-BY-WORD KINETIC TYPOGRAPHY TIMELINE (Placeholders)
       Replace with your exact sung words & timestamps (in seconds):
         time: when the word starts being sung
         end: when the word finishes / dissolves
         word: single word string
         style: 'normal' | 'emotional' | 'script' | 'float'
         x, y: position (%) inside the right-side lyrics stage
         rot: subtle tilt in degrees
         dissolve: true to burst into tiny glowing particles on exit
       ========================================================= */
    const HERO_KINETIC_WORDS = [
  {
    "time": 0.92,
    "end": 2.17,
    "word": "Her",
    "style": "script",
    "x": 32,
    "y": 36,
    "rot": -2,
    "dissolve": true
  },
  {
    "time": 1.82,
    "end": 2.43,
    "word": "love",
    "style": "emotional",
    "x": 60,
    "y": 44,
    "rot": 2,
    "dissolve": true
  },
  {
    "time": 2.08,
    "end": 2.51,
    "word": "is",
    "style": "normal",
    "x": 46,
    "y": 54,
    "rot": -1.5,
    "dissolve": false
  },
  {
    "time": 2.16,
    "end": 3.25,
    "word": "in",
    "style": "normal",
    "x": 54,
    "y": 38,
    "rot": 1.5,
    "dissolve": false
  },
  {
    "time": 2.9,
    "end": 3.61,
    "word": "your",
    "style": "normal",
    "x": 36,
    "y": 52,
    "rot": -2.5,
    "dissolve": false
  },
  {
    "time": 3.26,
    "end": 3.93,
    "word": "head",
    "style": "float",
    "x": 64,
    "y": 56,
    "rot": 2,
    "dissolve": false
  },
  {
    "time": 3.58,
    "end": 4.29,
    "word": "You",
    "style": "script",
    "x": 32,
    "y": 36,
    "rot": -2,
    "dissolve": true
  },
  {
    "time": 3.94,
    "end": 4.85,
    "word": "lost",
    "style": "normal",
    "x": 60,
    "y": 44,
    "rot": 2,
    "dissolve": false
  },
  {
    "time": 4.5,
    "end": 5.31,
    "word": "your",
    "style": "normal",
    "x": 46,
    "y": 54,
    "rot": -1.5,
    "dissolve": false
  },
  {
    "time": 4.96,
    "end": 6.17,
    "word": "earrings",
    "style": "emotional",
    "x": 54,
    "y": 38,
    "rot": 1.5,
    "dissolve": true
  },
  {
    "time": 5.82,
    "end": 6.43,
    "word": "in",
    "style": "normal",
    "x": 36,
    "y": 52,
    "rot": -2.5,
    "dissolve": false
  },
  {
    "time": 6.08,
    "end": 6.51,
    "word": "her",
    "style": "script",
    "x": 64,
    "y": 56,
    "rot": 2,
    "dissolve": true
  },
  {
    "time": 6.16,
    "end": 6.95,
    "word": "bed",
    "style": "normal",
    "x": 32,
    "y": 36,
    "rot": -2,
    "dissolve": false
  },
  {
    "time": 6.6,
    "end": 7.35,
    "word": "You",
    "style": "script",
    "x": 60,
    "y": 44,
    "rot": 2,
    "dissolve": true
  },
  {
    "time": 7,
    "end": 8.09,
    "word": "couldn't",
    "style": "normal",
    "x": 46,
    "y": 54,
    "rot": -1.5,
    "dissolve": false
  },
  {
    "time": 7.74,
    "end": 8.51,
    "word": "tell",
    "style": "normal",
    "x": 54,
    "y": 38,
    "rot": 1.5,
    "dissolve": false
  },
  {
    "time": 8.16,
    "end": 8.81,
    "word": "her",
    "style": "script",
    "x": 36,
    "y": 52,
    "rot": -2.5,
    "dissolve": true
  },
  {
    "time": 8.46,
    "end": 9.21,
    "word": "that",
    "style": "float",
    "x": 64,
    "y": 56,
    "rot": 2,
    "dissolve": false
  },
  {
    "time": 8.86,
    "end": 9.57,
    "word": "you",
    "style": "script",
    "x": 32,
    "y": 36,
    "rot": -2,
    "dissolve": true
  },
  {
    "time": 9.22,
    "end": 9.97,
    "word": "lost",
    "style": "normal",
    "x": 60,
    "y": 44,
    "rot": 2,
    "dissolve": false
  },
  {
    "time": 9.62,
    "end": 10.31,
    "word": "'em",
    "style": "normal",
    "x": 46,
    "y": 54,
    "rot": -1.5,
    "dissolve": false
  },
  {
    "time": 9.96,
    "end": 10.63,
    "word": "'Cause",
    "style": "float",
    "x": 54,
    "y": 38,
    "rot": 1.5,
    "dissolve": false
  },
  {
    "time": 10.28,
    "end": 11.09,
    "word": "you're",
    "style": "normal",
    "x": 36,
    "y": 52,
    "rot": -2.5,
    "dissolve": false
  },
  {
    "time": 10.74,
    "end": 11.49,
    "word": "scared",
    "style": "emotional",
    "x": 64,
    "y": 56,
    "rot": 2,
    "dissolve": true
  },
  {
    "time": 11.14,
    "end": 11.77,
    "word": "and",
    "style": "normal",
    "x": 32,
    "y": 36,
    "rot": -2,
    "dissolve": false
  },
  {
    "time": 11.42,
    "end": 12.25,
    "word": "you're",
    "style": "float",
    "x": 60,
    "y": 44,
    "rot": 2,
    "dissolve": false
  },
  {
    "time": 11.9,
    "end": 12.59,
    "word": "not",
    "style": "normal",
    "x": 46,
    "y": 54,
    "rot": -1.5,
    "dissolve": false
  },
  {
    "time": 12.24,
    "end": 13.27,
    "word": "talking",
    "style": "normal",
    "x": 54,
    "y": 38,
    "rot": 1.5,
    "dissolve": false
  },
  {
    "time": 12.92,
    "end": 13.71,
    "word": "So",
    "style": "normal",
    "x": 36,
    "y": 52,
    "rot": -2.5,
    "dissolve": false
  },
  {
    "time": 13.36,
    "end": 14.45,
    "word": "you",
    "style": "script",
    "x": 64,
    "y": 56,
    "rot": 2,
    "dissolve": true
  },
  {
    "time": 14.1,
    "end": 14.85,
    "word": "think",
    "style": "normal",
    "x": 32,
    "y": 36,
    "rot": -2,
    "dissolve": false
  },
  {
    "time": 14.5,
    "end": 15.09,
    "word": "of",
    "style": "normal",
    "x": 60,
    "y": 44,
    "rot": 2,
    "dissolve": false
  },
  {
    "time": 14.74,
    "end": 15.17,
    "word": "what",
    "style": "normal",
    "x": 46,
    "y": 54,
    "rot": -1.5,
    "dissolve": false
  },
  {
    "time": 14.82,
    "end": 15.61,
    "word": "to",
    "style": "float",
    "x": 54,
    "y": 38,
    "rot": 1.5,
    "dissolve": false
  },
  {
    "time": 15.26,
    "end": 15.93,
    "word": "say",
    "style": "normal",
    "x": 36,
    "y": 52,
    "rot": -2.5,
    "dissolve": false
  },
  {
    "time": 15.58,
    "end": 16.33,
    "word": "Then",
    "style": "normal",
    "x": 64,
    "y": 56,
    "rot": 2,
    "dissolve": false
  },
  {
    "time": 15.98,
    "end": 16.69,
    "word": "save",
    "style": "normal",
    "x": 32,
    "y": 36,
    "rot": -2,
    "dissolve": false
  },
  {
    "time": 16.34,
    "end": 17.89,
    "word": "it",
    "style": "float",
    "x": 60,
    "y": 44,
    "rot": 2,
    "dissolve": false
  },
  {
    "time": 17.54,
    "end": 18.61,
    "word": "for",
    "style": "normal",
    "x": 46,
    "y": 54,
    "rot": -1.5,
    "dissolve": false
  },
  {
    "time": 18.26,
    "end": 18.95,
    "word": "another",
    "style": "normal",
    "x": 54,
    "y": 38,
    "rot": 1.5,
    "dissolve": false
  },
  {
    "time": 18.6,
    "end": 19.13,
    "word": "day",
    "style": "normal",
    "x": 36,
    "y": 52,
    "rot": -2.5,
    "dissolve": false
  },
  {
    "time": 18.78,
    "end": 19.31,
    "word": "'Cause",
    "style": "float",
    "x": 64,
    "y": 56,
    "rot": 2,
    "dissolve": false
  },
  {
    "time": 18.96,
    "end": 19.77,
    "word": "you",
    "style": "script",
    "x": 32,
    "y": 36,
    "rot": -2,
    "dissolve": true
  },
  {
    "time": 19.42,
    "end": 20.37,
    "word": "just",
    "style": "normal",
    "x": 60,
    "y": 44,
    "rot": 2,
    "dissolve": false
  },
  {
    "time": 20.02,
    "end": 20.83,
    "word": "never",
    "style": "normal",
    "x": 46,
    "y": 54,
    "rot": -1.5,
    "dissolve": false
  },
  {
    "time": 20.48,
    "end": 21.19,
    "word": "had",
    "style": "float",
    "x": 54,
    "y": 38,
    "rot": 1.5,
    "dissolve": false
  },
  {
    "time": 20.84,
    "end": 21.61,
    "word": "the",
    "style": "normal",
    "x": 36,
    "y": 52,
    "rot": -2.5,
    "dissolve": false
  },
  {
    "time": 21.26,
    "end": 21.97,
    "word": "heart",
    "style": "emotional",
    "x": 64,
    "y": 56,
    "rot": 2,
    "dissolve": true
  },
  {
    "time": 21.62,
    "end": 22.41,
    "word": "Now",
    "style": "normal",
    "x": 32,
    "y": 36,
    "rot": -2,
    "dissolve": false
  },
  {
    "time": 22.06,
    "end": 22.81,
    "word": "they",
    "style": "float",
    "x": 60,
    "y": 44,
    "rot": 2,
    "dissolve": false
  },
  {
    "time": 22.46,
    "end": 23.25,
    "word": "just",
    "style": "normal",
    "x": 46,
    "y": 54,
    "rot": -1.5,
    "dissolve": false
  },
  {
    "time": 22.9,
    "end": 23.67,
    "word": "drift",
    "style": "normal",
    "x": 54,
    "y": 38,
    "rot": 1.5,
    "dissolve": false
  },
  {
    "time": 23.32,
    "end": 24.63,
    "word": "further",
    "style": "normal",
    "x": 36,
    "y": 52,
    "rot": -2.5,
    "dissolve": false
  },
  {
    "time": 24.28,
    "end": 25.43,
    "word": "apart",
    "style": "emotional",
    "x": 64,
    "y": 56,
    "rot": 2,
    "dissolve": true
  },
  {
    "time": 25.08,
    "end": 26.01,
    "word": "From",
    "style": "normal",
    "x": 32,
    "y": 36,
    "rot": -2,
    "dissolve": false
  },
  {
    "time": 25.66,
    "end": 27.35,
    "word": "you,",
    "style": "script",
    "x": 60,
    "y": 44,
    "rot": 2,
    "dissolve": true
  },
  {
    "time": 27,
    "end": 28.85,
    "word": "oh",
    "style": "script",
    "x": 46,
    "y": 54,
    "rot": -1.5,
    "dissolve": true
  },
  {
    "time": 28.58,
    "end": 30.43,
    "word": "From",
    "style": "float",
    "x": 54,
    "y": 38,
    "rot": 1.5,
    "dissolve": false
  },
  {
    "time": 31.44,
    "end": 33.23,
    "word": "you,",
    "style": "script",
    "x": 36,
    "y": 52,
    "rot": -2.5,
    "dissolve": true
  },
  {
    "time": 32.88,
    "end": 34.73,
    "word": "oh",
    "style": "script",
    "x": 64,
    "y": 56,
    "rot": 2,
    "dissolve": true
  },
  {
    "time": 34.78,
    "end": 36.63,
    "word": "From",
    "style": "normal",
    "x": 32,
    "y": 36,
    "rot": -2,
    "dissolve": false
  },
  {
    "time": 37.44,
    "end": 39.66,
    "word": "you,",
    "style": "script",
    "x": 60,
    "y": 44,
    "rot": 2,
    "dissolve": true
  },
  {
    "time": 39.66,
    "end": 40.93,
    "word": "oh",
    "style": "script",
    "x": 46,
    "y": 54,
    "rot": -1.5,
    "dissolve": true
  },
  {
    "time": 40.58,
    "end": 42.43,
    "word": "From",
    "style": "normal",
    "x": 54,
    "y": 38,
    "rot": 1.5,
    "dissolve": false
  },
  {
    "time": 43.42,
    "end": 44.55,
    "word": "you,",
    "style": "script",
    "x": 36,
    "y": 52,
    "rot": -2.5,
    "dissolve": true
  },
  {
    "time": 44.2,
    "end": 46.05,
    "word": "oh",
    "style": "script",
    "x": 64,
    "y": 56,
    "rot": 2,
    "dissolve": true
  },
  {
    "time": 73.38,
    "end": 74.11,
    "word": "Her",
    "style": "script",
    "x": 32,
    "y": 36,
    "rot": -2,
    "dissolve": true
  },
  {
    "time": 73.76,
    "end": 74.59,
    "word": "love",
    "style": "emotional",
    "x": 60,
    "y": 44,
    "rot": 2,
    "dissolve": true
  },
  {
    "time": 74.24,
    "end": 74.83,
    "word": "is",
    "style": "normal",
    "x": 46,
    "y": 54,
    "rot": -1.5,
    "dissolve": false
  },
  {
    "time": 74.48,
    "end": 75.21,
    "word": "in",
    "style": "float",
    "x": 54,
    "y": 38,
    "rot": 1.5,
    "dissolve": false
  },
  {
    "time": 74.86,
    "end": 75.63,
    "word": "your",
    "style": "normal",
    "x": 36,
    "y": 52,
    "rot": -2.5,
    "dissolve": false
  },
  {
    "time": 75.28,
    "end": 76.11,
    "word": "head",
    "style": "normal",
    "x": 64,
    "y": 56,
    "rot": 2,
    "dissolve": false
  },
  {
    "time": 75.76,
    "end": 76.31,
    "word": "You",
    "style": "script",
    "x": 32,
    "y": 36,
    "rot": -2,
    "dissolve": true
  },
  {
    "time": 75.96,
    "end": 76.79,
    "word": "lost",
    "style": "float",
    "x": 60,
    "y": 44,
    "rot": 2,
    "dissolve": false
  },
  {
    "time": 76.44,
    "end": 77.23,
    "word": "your",
    "style": "normal",
    "x": 46,
    "y": 54,
    "rot": -1.5,
    "dissolve": false
  },
  {
    "time": 76.88,
    "end": 78.17,
    "word": "earrings",
    "style": "emotional",
    "x": 54,
    "y": 38,
    "rot": 1.5,
    "dissolve": true
  },
  {
    "time": 77.82,
    "end": 78.45,
    "word": "in",
    "style": "normal",
    "x": 36,
    "y": 52,
    "rot": -2.5,
    "dissolve": false
  },
  {
    "time": 78.1,
    "end": 78.53,
    "word": "her",
    "style": "script",
    "x": 64,
    "y": 56,
    "rot": 2,
    "dissolve": true
  },
  {
    "time": 78.18,
    "end": 78.95,
    "word": "bed",
    "style": "normal",
    "x": 32,
    "y": 36,
    "rot": -2,
    "dissolve": false
  },
  {
    "time": 78.6,
    "end": 79.27,
    "word": "You",
    "style": "script",
    "x": 60,
    "y": 44,
    "rot": 2,
    "dissolve": true
  },
  {
    "time": 78.92,
    "end": 80.13,
    "word": "couldn't",
    "style": "normal",
    "x": 46,
    "y": 54,
    "rot": -1.5,
    "dissolve": false
  },
  {
    "time": 79.78,
    "end": 80.49,
    "word": "tell",
    "style": "float",
    "x": 54,
    "y": 38,
    "rot": 1.5,
    "dissolve": false
  },
  {
    "time": 80.14,
    "end": 80.73,
    "word": "her",
    "style": "script",
    "x": 36,
    "y": 52,
    "rot": -2.5,
    "dissolve": true
  },
  {
    "time": 80.38,
    "end": 81.19,
    "word": "that",
    "style": "normal",
    "x": 64,
    "y": 56,
    "rot": 2,
    "dissolve": false
  },
  {
    "time": 80.84,
    "end": 81.57,
    "word": "you",
    "style": "script",
    "x": 32,
    "y": 36,
    "rot": -2,
    "dissolve": true
  },
  {
    "time": 81.22,
    "end": 81.97,
    "word": "lost",
    "style": "float",
    "x": 60,
    "y": 44,
    "rot": 2,
    "dissolve": false
  },
  {
    "time": 81.62,
    "end": 82.39,
    "word": "'em",
    "style": "normal",
    "x": 46,
    "y": 54,
    "rot": -1.5,
    "dissolve": false
  },
  {
    "time": 82.04,
    "end": 82.65,
    "word": "'Cause",
    "style": "normal",
    "x": 54,
    "y": 38,
    "rot": 1.5,
    "dissolve": false
  },
  {
    "time": 82.3,
    "end": 83.01,
    "word": "you're",
    "style": "normal",
    "x": 36,
    "y": 52,
    "rot": -2.5,
    "dissolve": false
  },
  {
    "time": 82.66,
    "end": 83.49,
    "word": "scared",
    "style": "emotional",
    "x": 64,
    "y": 56,
    "rot": 2,
    "dissolve": true
  },
  {
    "time": 83.14,
    "end": 83.75,
    "word": "and",
    "style": "normal",
    "x": 32,
    "y": 36,
    "rot": -2,
    "dissolve": false
  },
  {
    "time": 83.4,
    "end": 84.13,
    "word": "you're",
    "style": "normal",
    "x": 60,
    "y": 44,
    "rot": 2,
    "dissolve": false
  },
  {
    "time": 83.78,
    "end": 84.79,
    "word": "not",
    "style": "normal",
    "x": 46,
    "y": 54,
    "rot": -1.5,
    "dissolve": false
  },
  {
    "time": 84.44,
    "end": 85.29,
    "word": "talking",
    "style": "float",
    "x": 54,
    "y": 38,
    "rot": 1.5,
    "dissolve": false
  },
  {
    "time": 84.94,
    "end": 85.69,
    "word": "So",
    "style": "normal",
    "x": 36,
    "y": 52,
    "rot": -2.5,
    "dissolve": false
  },
  {
    "time": 85.34,
    "end": 86.07,
    "word": "you",
    "style": "script",
    "x": 64,
    "y": 56,
    "rot": 2,
    "dissolve": true
  },
  {
    "time": 85.72,
    "end": 86.51,
    "word": "think",
    "style": "normal",
    "x": 32,
    "y": 36,
    "rot": -2,
    "dissolve": false
  },
  {
    "time": 86.16,
    "end": 86.83,
    "word": "of",
    "style": "float",
    "x": 60,
    "y": 44,
    "rot": 2,
    "dissolve": false
  },
  {
    "time": 86.48,
    "end": 87.15,
    "word": "what",
    "style": "normal",
    "x": 46,
    "y": 54,
    "rot": -1.5,
    "dissolve": false
  },
  {
    "time": 86.8,
    "end": 87.53,
    "word": "to",
    "style": "normal",
    "x": 54,
    "y": 38,
    "rot": 1.5,
    "dissolve": false
  },
  {
    "time": 87.18,
    "end": 87.99,
    "word": "say",
    "style": "normal",
    "x": 36,
    "y": 52,
    "rot": -2.5,
    "dissolve": false
  },
  {
    "time": 87.64,
    "end": 88.31,
    "word": "Then",
    "style": "float",
    "x": 64,
    "y": 56,
    "rot": 2,
    "dissolve": false
  },
  {
    "time": 87.96,
    "end": 88.67,
    "word": "save",
    "style": "normal",
    "x": 32,
    "y": 36,
    "rot": -2,
    "dissolve": false
  },
  {
    "time": 88.32,
    "end": 89.03,
    "word": "it",
    "style": "normal",
    "x": 60,
    "y": 44,
    "rot": 2,
    "dissolve": false
  },
  {
    "time": 88.68,
    "end": 89.55,
    "word": "for",
    "style": "normal",
    "x": 46,
    "y": 54,
    "rot": -1.5,
    "dissolve": false
  },
  {
    "time": 89.2,
    "end": 90.47,
    "word": "another",
    "style": "float",
    "x": 54,
    "y": 38,
    "rot": 1.5,
    "dissolve": false
  },
  {
    "time": 90.12,
    "end": 90.95,
    "word": "day",
    "style": "normal",
    "x": 36,
    "y": 52,
    "rot": -2.5,
    "dissolve": false
  },
  {
    "time": 90.6,
    "end": 91.33,
    "word": "'Cause",
    "style": "normal",
    "x": 64,
    "y": 56,
    "rot": 2,
    "dissolve": false
  },
  {
    "time": 90.98,
    "end": 91.77,
    "word": "you",
    "style": "script",
    "x": 32,
    "y": 36,
    "rot": -2,
    "dissolve": true
  },
  {
    "time": 91.42,
    "end": 92.09,
    "word": "just",
    "style": "float",
    "x": 60,
    "y": 44,
    "rot": 2,
    "dissolve": false
  },
  {
    "time": 91.74,
    "end": 92.81,
    "word": "never",
    "style": "normal",
    "x": 46,
    "y": 54,
    "rot": -1.5,
    "dissolve": false
  },
  {
    "time": 92.46,
    "end": 93.17,
    "word": "had",
    "style": "normal",
    "x": 54,
    "y": 38,
    "rot": 1.5,
    "dissolve": false
  },
  {
    "time": 92.82,
    "end": 93.47,
    "word": "the",
    "style": "normal",
    "x": 36,
    "y": 52,
    "rot": -2.5,
    "dissolve": false
  },
  {
    "time": 93.12,
    "end": 93.97,
    "word": "heart",
    "style": "emotional",
    "x": 64,
    "y": 56,
    "rot": 2,
    "dissolve": true
  },
  {
    "time": 93.62,
    "end": 94.37,
    "word": "Now",
    "style": "normal",
    "x": 32,
    "y": 36,
    "rot": -2,
    "dissolve": false
  },
  {
    "time": 94.02,
    "end": 94.75,
    "word": "they",
    "style": "normal",
    "x": 60,
    "y": 44,
    "rot": 2,
    "dissolve": false
  },
  {
    "time": 94.4,
    "end": 95.01,
    "word": "just",
    "style": "normal",
    "x": 46,
    "y": 54,
    "rot": -1.5,
    "dissolve": false
  },
  {
    "time": 94.66,
    "end": 95.53,
    "word": "drift",
    "style": "float",
    "x": 54,
    "y": 38,
    "rot": 1.5,
    "dissolve": false
  },
  {
    "time": 95.18,
    "end": 96.47,
    "word": "further",
    "style": "normal",
    "x": 36,
    "y": 52,
    "rot": -2.5,
    "dissolve": false
  },
  {
    "time": 96.12,
    "end": 97.37,
    "word": "apart",
    "style": "emotional",
    "x": 64,
    "y": 56,
    "rot": 2,
    "dissolve": true
  },
  {
    "time": 97.02,
    "end": 97.61,
    "word": "From",
    "style": "normal",
    "x": 32,
    "y": 36,
    "rot": -2,
    "dissolve": false
  },
  {
    "time": 97.26,
    "end": 98.19,
    "word": "you,",
    "style": "script",
    "x": 60,
    "y": 44,
    "rot": 2,
    "dissolve": true
  },
  {
    "time": 97.84,
    "end": 98.43,
    "word": "oh",
    "style": "script",
    "x": 46,
    "y": 54,
    "rot": -1.5,
    "dissolve": true
  },
  {
    "time": 98.08,
    "end": 99.01,
    "word": "Extra,",
    "style": "normal",
    "x": 54,
    "y": 38,
    "rot": 1.5,
    "dissolve": false
  },
  {
    "time": 98.66,
    "end": 99.43,
    "word": "extra,",
    "style": "normal",
    "x": 36,
    "y": 52,
    "rot": -2.5,
    "dissolve": false
  },
  {
    "time": 99.08,
    "end": 99.83,
    "word": "read",
    "style": "float",
    "x": 64,
    "y": 56,
    "rot": 2,
    "dissolve": false
  },
  {
    "time": 99.48,
    "end": 100.13,
    "word": "all",
    "style": "normal",
    "x": 32,
    "y": 36,
    "rot": -2,
    "dissolve": false
  },
  {
    "time": 99.78,
    "end": 100.67,
    "word": "about",
    "style": "normal",
    "x": 60,
    "y": 44,
    "rot": 2,
    "dissolve": false
  },
  {
    "time": 100.32,
    "end": 100.87,
    "word": "it",
    "style": "normal",
    "x": 46,
    "y": 54,
    "rot": -1.5,
    "dissolve": false
  },
  {
    "time": 100.52,
    "end": 100.99,
    "word": "Mac",
    "style": "float",
    "x": 54,
    "y": 38,
    "rot": 1.5,
    "dissolve": false
  },
  {
    "time": 100.64,
    "end": 101.11,
    "word": "is",
    "style": "normal",
    "x": 36,
    "y": 52,
    "rot": -2.5,
    "dissolve": false
  },
  {
    "time": 100.76,
    "end": 101.19,
    "word": "in",
    "style": "normal",
    "x": 64,
    "y": 56,
    "rot": 2,
    "dissolve": false
  },
  {
    "time": 100.84,
    "end": 101.26,
    "word": "his",
    "style": "normal",
    "x": 32,
    "y": 36,
    "rot": -2,
    "dissolve": false
  },
  {
    "time": 100.84,
    "end": 101.27,
    "word": "feelings",
    "style": "emotional",
    "x": 60,
    "y": 44,
    "rot": 2,
    "dissolve": true
  },
  {
    "time": 100.92,
    "end": 101.34,
    "word": "and",
    "style": "normal",
    "x": 46,
    "y": 54,
    "rot": -1.5,
    "dissolve": false
  },
  {
    "time": 100.84,
    "end": 101.26,
    "word": "he",
    "style": "normal",
    "x": 54,
    "y": 38,
    "rot": 1.5,
    "dissolve": false
  },
  {
    "time": 100.84,
    "end": 101.26,
    "word": "can't",
    "style": "normal",
    "x": 36,
    "y": 52,
    "rot": -2.5,
    "dissolve": false
  },
  {
    "time": 100.84,
    "end": 101.26,
    "word": "get",
    "style": "float",
    "x": 64,
    "y": 56,
    "rot": 2,
    "dissolve": false
  },
  {
    "time": 100.84,
    "end": 101.26,
    "word": "out",
    "style": "normal",
    "x": 32,
    "y": 36,
    "rot": -2,
    "dissolve": false
  },
  {
    "time": 100.84,
    "end": 101.27,
    "word": "of",
    "style": "normal",
    "x": 60,
    "y": 44,
    "rot": 2,
    "dissolve": false
  },
  {
    "time": 100.92,
    "end": 101.34,
    "word": "it",
    "style": "normal",
    "x": 46,
    "y": 54,
    "rot": -1.5,
    "dissolve": false
  },
  {
    "time": 100.84,
    "end": 101.26,
    "word": "From",
    "style": "float",
    "x": 54,
    "y": 38,
    "rot": 1.5,
    "dissolve": false
  },
  {
    "time": 100.84,
    "end": 101.26,
    "word": "you,",
    "style": "script",
    "x": 36,
    "y": 52,
    "rot": -2.5,
    "dissolve": true
  },
  {
    "time": 100.84,
    "end": 101.26,
    "word": "oh",
    "style": "script",
    "x": 64,
    "y": 56,
    "rot": 2,
    "dissolve": true
  },
  {
    "time": 100.84,
    "end": 101.26,
    "word": "Extra,",
    "style": "normal",
    "x": 32,
    "y": 36,
    "rot": -2,
    "dissolve": false
  },
  {
    "time": 100.84,
    "end": 101.26,
    "word": "extra,",
    "style": "float",
    "x": 60,
    "y": 44,
    "rot": 2,
    "dissolve": false
  },
  {
    "time": 100.84,
    "end": 101.27,
    "word": "read",
    "style": "normal",
    "x": 46,
    "y": 54,
    "rot": -1.5,
    "dissolve": false
  },
  {
    "time": 100.92,
    "end": 101.47,
    "word": "all",
    "style": "normal",
    "x": 54,
    "y": 38,
    "rot": 1.5,
    "dissolve": false
  },
  {
    "time": 101.12,
    "end": 101.54,
    "word": "about",
    "style": "normal",
    "x": 36,
    "y": 52,
    "rot": -2.5,
    "dissolve": false
  },
  {
    "time": 101.18,
    "end": 101.73,
    "word": "it",
    "style": "float",
    "x": 64,
    "y": 56,
    "rot": 2,
    "dissolve": false
  },
  {
    "time": 101.38,
    "end": 101.8,
    "word": "Mac",
    "style": "normal",
    "x": 32,
    "y": 36,
    "rot": -2,
    "dissolve": false
  },
  {
    "time": 101.38,
    "end": 101.8,
    "word": "is",
    "style": "normal",
    "x": 60,
    "y": 44,
    "rot": 2,
    "dissolve": false
  },
  {
    "time": 101.38,
    "end": 101.8,
    "word": "in",
    "style": "normal",
    "x": 46,
    "y": 54,
    "rot": -1.5,
    "dissolve": false
  },
  {
    "time": 101.38,
    "end": 101.81,
    "word": "his",
    "style": "float",
    "x": 54,
    "y": 38,
    "rot": 1.5,
    "dissolve": false
  },
  {
    "time": 101.46,
    "end": 102.19,
    "word": "feelings",
    "style": "emotional",
    "x": 36,
    "y": 52,
    "rot": -2.5,
    "dissolve": true
  },
  {
    "time": 101.84,
    "end": 102.35,
    "word": "and",
    "style": "normal",
    "x": 64,
    "y": 56,
    "rot": 2,
    "dissolve": false
  },
  {
    "time": 102,
    "end": 102.57,
    "word": "he",
    "style": "normal",
    "x": 32,
    "y": 36,
    "rot": -2,
    "dissolve": false
  },
  {
    "time": 102.22,
    "end": 102.91,
    "word": "can't",
    "style": "float",
    "x": 60,
    "y": 44,
    "rot": 2,
    "dissolve": false
  },
  {
    "time": 102.56,
    "end": 103.27,
    "word": "get",
    "style": "normal",
    "x": 46,
    "y": 54,
    "rot": -1.5,
    "dissolve": false
  },
  {
    "time": 102.92,
    "end": 103.49,
    "word": "out",
    "style": "normal",
    "x": 54,
    "y": 38,
    "rot": 1.5,
    "dissolve": false
  },
  {
    "time": 103.14,
    "end": 103.71,
    "word": "of",
    "style": "normal",
    "x": 36,
    "y": 52,
    "rot": -2.5,
    "dissolve": false
  },
  {
    "time": 103.36,
    "end": 104.07,
    "word": "it",
    "style": "float",
    "x": 64,
    "y": 56,
    "rot": 2,
    "dissolve": false
  },
  {
    "time": 103.72,
    "end": 104.19,
    "word": "From",
    "style": "normal",
    "x": 32,
    "y": 36,
    "rot": -2,
    "dissolve": false
  },
  {
    "time": 103.84,
    "end": 104.27,
    "word": "you,",
    "style": "script",
    "x": 60,
    "y": 44,
    "rot": 2,
    "dissolve": true
  },
  {
    "time": 103.92,
    "end": 104.35,
    "word": "oh",
    "style": "script",
    "x": 46,
    "y": 54,
    "rot": -1.5,
    "dissolve": true
  },
  {
    "time": 104,
    "end": 104.91,
    "word": "Extra,",
    "style": "float",
    "x": 54,
    "y": 38,
    "rot": 1.5,
    "dissolve": false
  },
  {
    "time": 104.56,
    "end": 105.53,
    "word": "extra,",
    "style": "normal",
    "x": 36,
    "y": 52,
    "rot": -2.5,
    "dissolve": false
  },
  {
    "time": 105.18,
    "end": 105.69,
    "word": "read",
    "style": "normal",
    "x": 64,
    "y": 56,
    "rot": 2,
    "dissolve": false
  },
  {
    "time": 105.34,
    "end": 106.25,
    "word": "all",
    "style": "normal",
    "x": 32,
    "y": 36,
    "rot": -2,
    "dissolve": false
  },
  {
    "time": 105.9,
    "end": 106.67,
    "word": "about",
    "style": "float",
    "x": 60,
    "y": 44,
    "rot": 2,
    "dissolve": false
  },
  {
    "time": 106.32,
    "end": 107.13,
    "word": "it",
    "style": "normal",
    "x": 46,
    "y": 54,
    "rot": -1.5,
    "dissolve": false
  },
  {
    "time": 106.78,
    "end": 107.29,
    "word": "Mac",
    "style": "normal",
    "x": 54,
    "y": 38,
    "rot": 1.5,
    "dissolve": false
  },
  {
    "time": 106.94,
    "end": 107.36,
    "word": "is",
    "style": "normal",
    "x": 36,
    "y": 52,
    "rot": -2.5,
    "dissolve": false
  },
  {
    "time": 106.94,
    "end": 107.36,
    "word": "in",
    "style": "float",
    "x": 64,
    "y": 56,
    "rot": 2,
    "dissolve": false
  },
  {
    "time": 106.86,
    "end": 107.29,
    "word": "his",
    "style": "normal",
    "x": 32,
    "y": 36,
    "rot": -2,
    "dissolve": false
  },
  {
    "time": 106.94,
    "end": 107.45,
    "word": "feelings",
    "style": "emotional",
    "x": 60,
    "y": 44,
    "rot": 2,
    "dissolve": true
  },
  {
    "time": 107.1,
    "end": 108.55,
    "word": "and",
    "style": "normal",
    "x": 46,
    "y": 54,
    "rot": -1.5,
    "dissolve": false
  },
  {
    "time": 108.2,
    "end": 108.83,
    "word": "he",
    "style": "float",
    "x": 54,
    "y": 38,
    "rot": 1.5,
    "dissolve": false
  },
  {
    "time": 108.48,
    "end": 108.9,
    "word": "can't",
    "style": "normal",
    "x": 36,
    "y": 52,
    "rot": -2.5,
    "dissolve": false
  },
  {
    "time": 108.54,
    "end": 109.29,
    "word": "get",
    "style": "normal",
    "x": 64,
    "y": 56,
    "rot": 2,
    "dissolve": false
  },
  {
    "time": 108.94,
    "end": 109.43,
    "word": "out",
    "style": "normal",
    "x": 32,
    "y": 36,
    "rot": -2,
    "dissolve": false
  },
  {
    "time": 109.08,
    "end": 109.5,
    "word": "of",
    "style": "float",
    "x": 60,
    "y": 44,
    "rot": 2,
    "dissolve": false
  },
  {
    "time": 109.08,
    "end": 109.5,
    "word": "it",
    "style": "normal",
    "x": 46,
    "y": 54,
    "rot": -1.5,
    "dissolve": false
  },
  {
    "time": 109.08,
    "end": 109.5,
    "word": "From",
    "style": "normal",
    "x": 54,
    "y": 38,
    "rot": 1.5,
    "dissolve": false
  },
  {
    "time": 109.08,
    "end": 109.5,
    "word": "you,",
    "style": "script",
    "x": 36,
    "y": 52,
    "rot": -2.5,
    "dissolve": true
  },
  {
    "time": 109.08,
    "end": 109.5,
    "word": "oh",
    "style": "script",
    "x": 64,
    "y": 56,
    "rot": 2,
    "dissolve": true
  },
  {
    "time": 109.08,
    "end": 109.5,
    "word": "Extra,",
    "style": "normal",
    "x": 32,
    "y": 36,
    "rot": -2,
    "dissolve": false
  },
  {
    "time": 109.08,
    "end": 109.5,
    "word": "extra,",
    "style": "normal",
    "x": 60,
    "y": 44,
    "rot": 2,
    "dissolve": false
  },
  {
    "time": 109.08,
    "end": 109.5,
    "word": "read",
    "style": "normal",
    "x": 46,
    "y": 54,
    "rot": -1.5,
    "dissolve": false
  },
  {
    "time": 109.08,
    "end": 109.5,
    "word": "all",
    "style": "float",
    "x": 54,
    "y": 38,
    "rot": 1.5,
    "dissolve": false
  },
  {
    "time": 109.08,
    "end": 109.5,
    "word": "about",
    "style": "normal",
    "x": 36,
    "y": 52,
    "rot": -2.5,
    "dissolve": false
  },
  {
    "time": 109.08,
    "end": 109.5,
    "word": "it",
    "style": "normal",
    "x": 64,
    "y": 56,
    "rot": 2,
    "dissolve": false
  },
  {
    "time": 109.08,
    "end": 109.5,
    "word": "Mac",
    "style": "normal",
    "x": 32,
    "y": 36,
    "rot": -2,
    "dissolve": false
  },
  {
    "time": 109.08,
    "end": 109.5,
    "word": "is",
    "style": "float",
    "x": 60,
    "y": 44,
    "rot": 2,
    "dissolve": false
  },
  {
    "time": 109.08,
    "end": 109.5,
    "word": "in",
    "style": "normal",
    "x": 46,
    "y": 54,
    "rot": -1.5,
    "dissolve": false
  },
  {
    "time": 109.08,
    "end": 109.5,
    "word": "his",
    "style": "normal",
    "x": 54,
    "y": 38,
    "rot": 1.5,
    "dissolve": false
  },
  {
    "time": 109.08,
    "end": 109.51,
    "word": "feelings",
    "style": "emotional",
    "x": 36,
    "y": 52,
    "rot": -2.5,
    "dissolve": true
  },
  {
    "time": 109.16,
    "end": 109.63,
    "word": "and",
    "style": "float",
    "x": 64,
    "y": 56,
    "rot": 2,
    "dissolve": false
  },
  {
    "time": 109.28,
    "end": 109.7,
    "word": "he",
    "style": "normal",
    "x": 32,
    "y": 36,
    "rot": -2,
    "dissolve": false
  },
  {
    "time": 109.28,
    "end": 109.71,
    "word": "can't",
    "style": "normal",
    "x": 60,
    "y": 44,
    "rot": 2,
    "dissolve": false
  },
  {
    "time": 109.36,
    "end": 110.13,
    "word": "get",
    "style": "normal",
    "x": 46,
    "y": 54,
    "rot": -1.5,
    "dissolve": false
  },
  {
    "time": 109.78,
    "end": 110.2,
    "word": "out",
    "style": "float",
    "x": 54,
    "y": 38,
    "rot": 1.5,
    "dissolve": false
  },
  {
    "time": 109.78,
    "end": 110.2,
    "word": "of",
    "style": "normal",
    "x": 36,
    "y": 52,
    "rot": -2.5,
    "dissolve": false
  },
  {
    "time": 109.78,
    "end": 110.2,
    "word": "it",
    "style": "normal",
    "x": 64,
    "y": 56,
    "rot": 2,
    "dissolve": false
  },
  {
    "time": 109.78,
    "end": 110.2,
    "word": "From",
    "style": "normal",
    "x": 32,
    "y": 36,
    "rot": -2,
    "dissolve": false
  },
  {
    "time": 109.78,
    "end": 110.2,
    "word": "you,",
    "style": "script",
    "x": 60,
    "y": 44,
    "rot": 2,
    "dissolve": true
  },
  {
    "time": 109.78,
    "end": 110.2,
    "word": "oh",
    "style": "script",
    "x": 46,
    "y": 54,
    "rot": -1.5,
    "dissolve": true
  },
  {
    "time": 109.78,
    "end": 110.2,
    "word": "From",
    "style": "normal",
    "x": 54,
    "y": 38,
    "rot": 1.5,
    "dissolve": false
  },
  {
    "time": 109.78,
    "end": 110.2,
    "word": "you,",
    "style": "script",
    "x": 36,
    "y": 52,
    "rot": -2.5,
    "dissolve": true
  },
  {
    "time": 109.78,
    "end": 110.2,
    "word": "oh",
    "style": "script",
    "x": 64,
    "y": 56,
    "rot": 2,
    "dissolve": true
  },
  {
    "time": 109.78,
    "end": 110.2,
    "word": "From",
    "style": "normal",
    "x": 32,
    "y": 36,
    "rot": -2,
    "dissolve": false
  },
  {
    "time": 109.78,
    "end": 110.2,
    "word": "you,",
    "style": "script",
    "x": 60,
    "y": 44,
    "rot": 2,
    "dissolve": true
  },
  {
    "time": 109.78,
    "end": 110.21,
    "word": "oh",
    "style": "script",
    "x": 46,
    "y": 54,
    "rot": -1.5,
    "dissolve": true
  },
  {
    "time": 109.86,
    "end": 110.87,
    "word": "Extra,",
    "style": "float",
    "x": 54,
    "y": 38,
    "rot": 1.5,
    "dissolve": false
  },
  {
    "time": 110.52,
    "end": 111.39,
    "word": "extra,",
    "style": "normal",
    "x": 36,
    "y": 52,
    "rot": -2.5,
    "dissolve": false
  },
  {
    "time": 111.04,
    "end": 111.47,
    "word": "read",
    "style": "normal",
    "x": 64,
    "y": 56,
    "rot": 2,
    "dissolve": false
  },
  {
    "time": 111.12,
    "end": 112.11,
    "word": "all",
    "style": "normal",
    "x": 32,
    "y": 36,
    "rot": -2,
    "dissolve": false
  },
  {
    "time": 111.76,
    "end": 112.79,
    "word": "about",
    "style": "float",
    "x": 60,
    "y": 44,
    "rot": 2,
    "dissolve": false
  },
  {
    "time": 112.44,
    "end": 112.99,
    "word": "it",
    "style": "normal",
    "x": 46,
    "y": 54,
    "rot": -1.5,
    "dissolve": false
  },
  {
    "time": 112.64,
    "end": 113.06,
    "word": "Mac",
    "style": "normal",
    "x": 54,
    "y": 38,
    "rot": 1.5,
    "dissolve": false
  },
  {
    "time": 112.64,
    "end": 113.06,
    "word": "is",
    "style": "normal",
    "x": 36,
    "y": 52,
    "rot": -2.5,
    "dissolve": false
  },
  {
    "time": 112.64,
    "end": 113.06,
    "word": "in",
    "style": "float",
    "x": 64,
    "y": 56,
    "rot": 2,
    "dissolve": false
  },
  {
    "time": 112.64,
    "end": 113.07,
    "word": "his",
    "style": "normal",
    "x": 32,
    "y": 36,
    "rot": -2,
    "dissolve": false
  },
  {
    "time": 112.72,
    "end": 113.47,
    "word": "feelings",
    "style": "emotional",
    "x": 60,
    "y": 44,
    "rot": 2,
    "dissolve": true
  },
  {
    "time": 113.12,
    "end": 114.49,
    "word": "and",
    "style": "normal",
    "x": 46,
    "y": 54,
    "rot": -1.5,
    "dissolve": false
  },
  {
    "time": 114.14,
    "end": 114.56,
    "word": "he",
    "style": "float",
    "x": 54,
    "y": 38,
    "rot": 1.5,
    "dissolve": false
  },
  {
    "time": 114.18,
    "end": 114.89,
    "word": "can't",
    "style": "normal",
    "x": 36,
    "y": 52,
    "rot": -2.5,
    "dissolve": false
  },
  {
    "time": 114.54,
    "end": 115.23,
    "word": "get",
    "style": "normal",
    "x": 64,
    "y": 56,
    "rot": 2,
    "dissolve": false
  },
  {
    "time": 114.88,
    "end": 115.45,
    "word": "out",
    "style": "normal",
    "x": 32,
    "y": 36,
    "rot": -2,
    "dissolve": false
  },
  {
    "time": 115.1,
    "end": 115.67,
    "word": "of",
    "style": "float",
    "x": 60,
    "y": 44,
    "rot": 2,
    "dissolve": false
  },
  {
    "time": 115.32,
    "end": 116.19,
    "word": "it",
    "style": "normal",
    "x": 46,
    "y": 54,
    "rot": -1.5,
    "dissolve": false
  },
  {
    "time": 115.84,
    "end": 116.31,
    "word": "From",
    "style": "normal",
    "x": 54,
    "y": 38,
    "rot": 1.5,
    "dissolve": false
  },
  {
    "time": 115.96,
    "end": 116.38,
    "word": "you,",
    "style": "script",
    "x": 36,
    "y": 52,
    "rot": -2.5,
    "dissolve": true
  },
  {
    "time": 115.96,
    "end": 116.39,
    "word": "oh",
    "style": "script",
    "x": 64,
    "y": 56,
    "rot": 2,
    "dissolve": true
  },
  {
    "time": 116.04,
    "end": 116.81,
    "word": "Extra,",
    "style": "normal",
    "x": 32,
    "y": 36,
    "rot": -2,
    "dissolve": false
  },
  {
    "time": 116.46,
    "end": 117.65,
    "word": "extra,",
    "style": "normal",
    "x": 60,
    "y": 44,
    "rot": 2,
    "dissolve": false
  },
  {
    "time": 117.3,
    "end": 117.73,
    "word": "read",
    "style": "normal",
    "x": 46,
    "y": 54,
    "rot": -1.5,
    "dissolve": false
  },
  {
    "time": 117.38,
    "end": 118.23,
    "word": "all",
    "style": "float",
    "x": 54,
    "y": 38,
    "rot": 1.5,
    "dissolve": false
  },
  {
    "time": 117.88,
    "end": 118.69,
    "word": "about",
    "style": "normal",
    "x": 36,
    "y": 52,
    "rot": -2.5,
    "dissolve": false
  },
  {
    "time": 118.34,
    "end": 119.19,
    "word": "it",
    "style": "normal",
    "x": 64,
    "y": 56,
    "rot": 2,
    "dissolve": false
  },
  {
    "time": 118.84,
    "end": 119.26,
    "word": "Mac",
    "style": "normal",
    "x": 32,
    "y": 36,
    "rot": -2,
    "dissolve": false
  },
  {
    "time": 118.84,
    "end": 119.27,
    "word": "is",
    "style": "float",
    "x": 60,
    "y": 44,
    "rot": 2,
    "dissolve": false
  },
  {
    "time": 118.92,
    "end": 119.34,
    "word": "in",
    "style": "normal",
    "x": 46,
    "y": 54,
    "rot": -1.5,
    "dissolve": false
  },
  {
    "time": 118.84,
    "end": 119.27,
    "word": "his",
    "style": "normal",
    "x": 54,
    "y": 38,
    "rot": 1.5,
    "dissolve": false
  },
  {
    "time": 118.92,
    "end": 119.45,
    "word": "feelings",
    "style": "emotional",
    "x": 36,
    "y": 52,
    "rot": -2.5,
    "dissolve": true
  },
  {
    "time": 119.1,
    "end": 119.81,
    "word": "and",
    "style": "float",
    "x": 64,
    "y": 56,
    "rot": 2,
    "dissolve": false
  },
  {
    "time": 119.46,
    "end": 119.88,
    "word": "he",
    "style": "normal",
    "x": 32,
    "y": 36,
    "rot": -2,
    "dissolve": false
  },
  {
    "time": 119.46,
    "end": 119.88,
    "word": "can't",
    "style": "normal",
    "x": 60,
    "y": 44,
    "rot": 2,
    "dissolve": false
  },
  {
    "time": 119.46,
    "end": 119.88,
    "word": "get",
    "style": "normal",
    "x": 46,
    "y": 54,
    "rot": -1.5,
    "dissolve": false
  },
  {
    "time": 119.46,
    "end": 119.89,
    "word": "out",
    "style": "float",
    "x": 54,
    "y": 38,
    "rot": 1.5,
    "dissolve": false
  },
  {
    "time": 119.54,
    "end": 120.17,
    "word": "of",
    "style": "normal",
    "x": 36,
    "y": 52,
    "rot": -2.5,
    "dissolve": false
  },
  {
    "time": 119.82,
    "end": 120.61,
    "word": "it",
    "style": "normal",
    "x": 64,
    "y": 56,
    "rot": 2,
    "dissolve": false
  },
  {
    "time": 120.26,
    "end": 120.89,
    "word": "Can't",
    "style": "normal",
    "x": 32,
    "y": 36,
    "rot": -2,
    "dissolve": false
  },
  {
    "time": 120.54,
    "end": 121.39,
    "word": "get",
    "style": "float",
    "x": 60,
    "y": 44,
    "rot": 2,
    "dissolve": false
  },
  {
    "time": 121.04,
    "end": 121.53,
    "word": "out",
    "style": "normal",
    "x": 46,
    "y": 54,
    "rot": -1.5,
    "dissolve": false
  },
  {
    "time": 121.18,
    "end": 121.69,
    "word": "of",
    "style": "normal",
    "x": 54,
    "y": 38,
    "rot": 1.5,
    "dissolve": false
  },
  {
    "time": 121.34,
    "end": 123.19,
    "word": "it,",
    "style": "normal",
    "x": 36,
    "y": 52,
    "rot": -2.5,
    "dissolve": false
  },
  {
    "time": 127.68,
    "end": 128.31,
    "word": "can't",
    "style": "float",
    "x": 64,
    "y": 56,
    "rot": 2,
    "dissolve": false
  },
  {
    "time": 127.96,
    "end": 129.28,
    "word": "get",
    "style": "normal",
    "x": 32,
    "y": 36,
    "rot": -2,
    "dissolve": false
  },
  {
    "time": 128.16,
    "end": 130.01,
    "word": "out",
    "style": "normal",
    "x": 60,
    "y": 44,
    "rot": 2,
    "dissolve": false
  },
  {
    "time": 148.14,
    "end": 148.77,
    "word": "of",
    "style": "normal",
    "x": 46,
    "y": 54,
    "rot": -1.5,
    "dissolve": false
  },
  {
    "time": 148.42,
    "end": 150.27,
    "word": "it",
    "style": "float",
    "x": 54,
    "y": 38,
    "rot": 1.5,
    "dissolve": false
  },
  {
    "time": 149.94,
    "end": 150.57,
    "word": "Okay,",
    "style": "normal",
    "x": 36,
    "y": 52,
    "rot": -2.5,
    "dissolve": false
  },
  {
    "time": 150.22,
    "end": 150.75,
    "word": "well,",
    "style": "normal",
    "x": 64,
    "y": 56,
    "rot": 2,
    "dissolve": false
  },
  {
    "time": 150.4,
    "end": 150.89,
    "word": "I",
    "style": "normal",
    "x": 32,
    "y": 36,
    "rot": -2,
    "dissolve": false
  },
  {
    "time": 150.54,
    "end": 151.01,
    "word": "hope",
    "style": "emotional",
    "x": 60,
    "y": 44,
    "rot": 2,
    "dissolve": true
  },
  {
    "time": 150.66,
    "end": 151.09,
    "word": "you",
    "style": "script",
    "x": 46,
    "y": 54,
    "rot": -1.5,
    "dissolve": true
  },
  {
    "time": 150.74,
    "end": 151.29,
    "word": "like",
    "style": "normal",
    "x": 54,
    "y": 38,
    "rot": 1.5,
    "dissolve": false
  },
  {
    "time": 150.94,
    "end": 151.36,
    "word": "my",
    "style": "normal",
    "x": 36,
    "y": 52,
    "rot": -2.5,
    "dissolve": false
  },
  {
    "time": 151,
    "end": 153.1,
    "word": "mixtape",
    "style": "emotional",
    "x": 64,
    "y": 56,
    "rot": 2,
    "dissolve": true
  }
];

    const activeWordEls = new Map();
    let kineticRafId = null;

    function spawnKineticParticles(el) {
      if (reduceMotion || !el) return;
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const colors = ['#ffb8d6', '#ffd28a', '#f2a7bc', '#fff5f9'];
      for (let i = 0; i < 10; i++) {
        const sp = document.createElement('span');
        sp.className = 'kinetic-spark';
        sp.style.left = (r.left + Math.random() * r.width) + 'px';
        sp.style.top = (r.top + Math.random() * r.height) + 'px';
        sp.style.background = colors[i % colors.length];
        sp.style.setProperty('--kx', (Math.random() * 44 - 22).toFixed(1) + 'px');
        sp.style.setProperty('--ky', (-12 - Math.random() * 34).toFixed(1) + 'px');
        document.body.appendChild(sp);
        setTimeout(() => sp.remove(), 740);
      }
    }

    function clearLyricsDisplay() {
      if (kineticRafId !== null) {
        cancelAnimationFrame(kineticRafId);
        kineticRafId = null;
      }
      activeWordEls.forEach(el => el.remove());
      activeWordEls.clear();
      heroEl.classList.remove('is-lyrics-active');
      if (heroLyricsStage) heroLyricsStage.setAttribute('aria-hidden', 'true');
      if (lyricsViewport) lyricsViewport.innerHTML = '';
    }

    function syncHeroLyrics() {
      if (!lyricsViewport || !heroLyricsStage) return;
      if (heroAudio.paused || heroAudio.ended || heroAudio.muted) {
        clearLyricsDisplay();
        return;
      }

      heroEl.classList.add('is-lyrics-active');
      heroLyricsStage.setAttribute('aria-hidden', 'false');

      const t = heroAudio.currentTime;

      // Remove words whose timestamp window has passed or is not yet reached (handles seek too)
      activeWordEls.forEach((el, idx) => {
        const item = HERO_KINETIC_WORDS[idx];
        if (!item || t < item.time || t >= item.end) {
          activeWordEls.delete(idx);
          if (item && item.dissolve && t >= item.end) spawnKineticParticles(el);
          el.classList.remove('is-visible');
          el.classList.add('is-leaving');
          setTimeout(() => el.remove(), reduceMotion ? 0 : 380);
        }
      });

      // Spawn words currently active at audio.currentTime
      HERO_KINETIC_WORDS.forEach((item, idx) => {
        if (t >= item.time && t < item.end && !activeWordEls.has(idx)) {
          const span = document.createElement('span');
          span.className = 'kinetic-word';
          if (item.style === 'emotional') span.classList.add('is-emotional', 'is-float');
          else if (item.style === 'script') span.classList.add('is-script', 'is-float');
          else if (item.style === 'float') span.classList.add('is-float');

          span.style.left = (item.x ?? 50) + '%';
          span.style.top = (item.y ?? 50) + '%';
          span.style.setProperty('--k-rot', (item.rot ?? 0) + 'deg');
          span.textContent = item.word;

          lyricsViewport.appendChild(span);
          activeWordEls.set(idx, span);

          if (reduceMotion) {
            span.classList.add('is-visible');
          } else {
            requestAnimationFrame(() => {
              requestAnimationFrame(() => span.classList.add('is-visible'));
            });
          }
        }
      });
    }

    function runKineticLoop() {
      if (heroAudio.paused || heroAudio.ended || heroAudio.muted) {
        kineticRafId = null;
        return;
      }
      syncHeroLyrics();
      kineticRafId = requestAnimationFrame(runKineticLoop);
    }

    heroAudio.addEventListener('play', () => {
      syncHeroLyrics();
      if (kineticRafId === null) kineticRafId = requestAnimationFrame(runKineticLoop);
    });
    heroAudio.addEventListener('timeupdate', syncHeroLyrics);
    heroAudio.addEventListener('seeked', syncHeroLyrics);
    heroAudio.addEventListener('pause', clearLyricsDisplay);
    heroAudio.addEventListener('ended', clearLyricsDisplay);

    const musicMuteBtn = document.getElementById('music-mute-btn');
    let isMusicMuted = false;
    let wasPlayingBeforeMute = false;

    function updateMuteButtonUI() {
      if (!musicMuteBtn) return;
      musicMuteBtn.classList.toggle('is-muted', isMusicMuted);
      musicMuteBtn.setAttribute('aria-pressed', isMusicMuted ? 'true' : 'false');
      musicMuteBtn.setAttribute('aria-label', isMusicMuted ? 'Unmute background music' : 'Mute background music');
      musicMuteBtn.innerHTML = isMusicMuted
        ? '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line></svg>'
        : '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path></svg>';
    }

    if (musicMuteBtn) {
      musicMuteBtn.addEventListener('click', () => {
        if (!isMusicMuted) {
          isMusicMuted = true;
          wasPlayingBeforeMute = !heroAudio.paused;
          heroAudio.muted = true;
          if (!heroAudio.paused) {
            heroAudio.pause();
            vinylDisc.classList.remove('is-spinning');
            audioToggle.textContent = 'Play';
            audioToggle.setAttribute('aria-pressed', 'false');
          }
        } else {
          isMusicMuted = false;
          heroAudio.muted = false;
          if (wasPlayingBeforeMute) {
            wasPlayingBeforeMute = false;
            document.querySelectorAll('.voice-audio').forEach(a => { if (!a.paused) a.pause(); });
            heroAudio.play().then(() => {
              vinylDisc.classList.add('is-spinning');
              audioToggle.textContent = 'Pause';
              audioToggle.setAttribute('aria-pressed', 'true');
            }).catch(() => {});
          }
        }
        updateMuteButtonUI();
      });
    }

    heroAudio.addEventListener('error', () => {
      audioStatus.textContent = 'Missing file: love-website/audio/song.mp3';
      vinylDisc.classList.remove('is-spinning'); audioToggle.textContent = 'Play'; audioToggle.setAttribute('aria-pressed', 'false');
    });
    heroAudio.addEventListener('ended', () => {
      vinylDisc.classList.remove('is-spinning'); audioToggle.textContent = 'Play'; audioToggle.setAttribute('aria-pressed', 'false');
    });
    audioToggle.addEventListener('click', () => {
      if (heroAudio.paused) {
        if (isMusicMuted) {
          isMusicMuted = false;
          heroAudio.muted = false;
          updateMuteButtonUI();
        }
        document.querySelectorAll('.voice-audio').forEach(a => { if (!a.paused) a.pause(); });
        audioStatus.textContent = '';
        heroAudio.play().then(() => {
          vinylDisc.classList.add('is-spinning'); audioToggle.textContent = 'Pause'; audioToggle.setAttribute('aria-pressed', 'true');
        }).catch(() => {
          audioStatus.textContent = 'Missing file: love-website/audio/song.mp3';
          vinylDisc.classList.remove('is-spinning'); audioToggle.textContent = 'Play'; audioToggle.setAttribute('aria-pressed', 'false');
        });
      } else {
        wasPlayingBeforeMute = false;
        heroAudio.pause(); vinylDisc.classList.remove('is-spinning'); audioToggle.textContent = 'Play'; audioToggle.setAttribute('aria-pressed', 'false');
      }
    });

    // GLOBAL MULTI-DEPTH SNOW + DRIFTING PETALS + BURSTS + DAYS COUNTER + TAP HEARTS
    const startDate = new Date('2026-10-03T00:00:00');
    const nowDate = new Date();
    const daysSince = Math.max(0, Math.floor((nowDate - startDate) / 86400000));
    const daysBadge = document.getElementById('days-since-badge');
    if (daysBadge) {
      daysBadge.textContent = `${daysSince} days since 03.10.2026 ❤️`;
    }

    // Continuous Midnight Sky (pixel stars + blocky moon)
    const skyCanvas = document.getElementById('night-sky-canvas');
    if (skyCanvas) {
      const sCtx = skyCanvas.getContext('2d');
      function drawNightSky() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = innerWidth, h = innerHeight;
        skyCanvas.width = w * dpr;
        skyCanvas.height = h * dpr;
        skyCanvas.style.width = w + 'px';
        skyCanvas.style.height = h + 'px';
        sCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        sCtx.clearRect(0, 0, w, h);

        // Deterministic pixel stars
        const starCount = w <= 768 ? 55 : 95;
        for (let i = 0; i < starCount; i++) {
          const sx = ((i * 197 + 31) % 997) / 997 * w;
          const sy = ((i * 313 + 73) % 991) / 991 * (h * 0.72);
          const sz = i % 7 === 0 ? 3 : 2;
          sCtx.fillStyle = i % 9 === 0 ? 'rgba(255, 210, 138, 0.72)' : `rgba(255, 245, 233, ${0.32 + (i % 5) * 0.13})`;
          sCtx.fillRect(Math.round(sx), Math.round(sy), sz, sz);
        }

        // Blocky Minecraft moon in upper right
        const moonSize = w <= 768 ? 44 : 64;
        const mx = Math.round(w - moonSize - (w <= 768 ? 22 : 64));
        const my = w <= 768 ? 26 : 44;
        sCtx.fillStyle = 'rgba(255, 210, 138, 0.12)';
        sCtx.fillRect(mx - 12, my - 12, moonSize + 24, moonSize + 24);
        sCtx.fillStyle = '#FFF5E9';
        sCtx.fillRect(mx, my, moonSize, moonSize);
        sCtx.fillStyle = '#E8DCC8';
        sCtx.fillRect(mx + Math.round(moonSize * 0.18), my + Math.round(moonSize * 0.22), Math.round(moonSize * 0.22), Math.round(moonSize * 0.22));
        sCtx.fillRect(mx + Math.round(moonSize * 0.56), my + Math.round(moonSize * 0.54), Math.round(moonSize * 0.18), Math.round(moonSize * 0.18));
      }
      drawNightSky();
      addEventListener('resize', drawNightSky);
    }

    document.getElementById('main-flow').addEventListener('pointerdown', e => {
      if (reduceMotion) return;
      const heart = document.createElement('span');
      heart.className = 'tap-pixel-heart';
      heart.textContent = '♥';
      heart.style.left = e.clientX + 'px';
      heart.style.top = e.clientY + 'px';
      document.body.appendChild(heart);
      setTimeout(() => heart.remove(), 860);
    });

    const gCanvas = document.getElementById('global-snow');
    const gCtx = gCanvas.getContext('2d');
    gCanvas.classList.add('is-active');
    let gW = innerWidth, gH = innerHeight, gFlakes = [], gPetals = [];
    const burstParticles = [];

    function resetGlobalSnow() {
      const small = innerWidth <= 768;
      const count = reduceMotion ? 0 : (small ? 42 : 95);
      const petalCount = reduceMotion ? 0 : (small ? 8 : 16);
      gFlakes = Array.from({ length: count }, (_, i) => {
        const depth = i % 3;
        return {
          x: rand(0, gW), y: rand(0, gH), depth,
          r: depth === 0 ? rand(0.8, 1.3) : depth === 1 ? rand(1.4, 2.1) : rand(2.2, 3.2),
          speed: depth === 0 ? rand(0.28, 0.5) : depth === 1 ? rand(0.55, 0.95) : rand(1.0, 1.55),
          alpha: depth === 0 ? 0.45 : depth === 1 ? 0.68 : 0.88,
          phase: rand(0, 6.28)
        };
      });
      gPetals = Array.from({ length: petalCount }, () => ({
        x: rand(0, gW), y: rand(0, gH),
        vx: rand(-0.35, 0.35), vy: rand(0.45, 0.95),
        size: rand(4, 6.5), phase: rand(0, 6.28)
      }));
    }
    function resizeGlobalSnow() {
      const dpr = Math.min(window.devicePixelRatio || 1, innerWidth <= 768 ? 1.5 : 2);
      gW = innerWidth; gH = innerHeight;
      gCanvas.width = gW * dpr; gCanvas.height = gH * dpr;
      gCanvas.style.width = gW + 'px'; gCanvas.style.height = gH + 'px';
      gCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      resetGlobalSnow();
    }
    reducedMotionMQ.addEventListener('change', e => { reduceMotion = e.matches; resetGlobalSnow(); });

    function spawnGlobalBurst(x, y, colors, count = 14) {
      for (let i = 0; i < count && burstParticles.length < 180; i++) {
        const a = rand(0, Math.PI * 2), v = rand(1.5, 5.2);
        burstParticles.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 1.5, size: rand(4, 7), color: colors[(Math.random() * colors.length) | 0], life: rand(26, 46) });
      }
    }
    function animateGlobalSnow(t) {
      requestAnimationFrame(animateGlobalSnow);
      gCtx.clearRect(0, 0, gW, gH);
      if (!reduceMotion && gFlakes.length) {
        for (let i = 0; i < gFlakes.length; i++) {
          const f = gFlakes[i];
          f.y += f.speed; f.x += Math.sin(t / (1500 - f.depth * 200) + f.phase) * (0.18 + f.depth * 0.14);
          if (f.y > gH + 5) { f.y = -5; f.x = rand(0, gW); }
          gCtx.fillStyle = `rgba(255, 255, 255, ${f.alpha})`;
          gCtx.beginPath(); gCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2); gCtx.fill();
          gCtx.strokeStyle = `rgba(110, 152, 194, ${f.alpha * 0.45})`; gCtx.lineWidth = 0.65; gCtx.stroke();
        }
        for (let i = 0; i < gPetals.length; i++) {
          const pt = gPetals[i];
          pt.y += pt.vy; pt.x += pt.vx + Math.sin(t / 1200 + pt.phase) * 0.35;
          if (pt.y > gH + 8) { pt.y = -8; pt.x = rand(0, gW); }
          gCtx.fillStyle = 'rgba(242, 167, 188, 0.72)';
          gCtx.fillRect(Math.round(pt.x), Math.round(pt.y), pt.size, pt.size * 0.7);
        }
      }
      for (let i = burstParticles.length - 1; i >= 0; i--) {
        const p = burstParticles[i];
        p.vy += 0.22; p.x += p.vx; p.y += p.vy; p.life -= 1;
        if (p.life <= 0) { burstParticles.splice(i, 1); continue; }
        gCtx.globalAlpha = Math.max(0, p.life / 20);
        gCtx.fillStyle = p.color;
        gCtx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
      }
      gCtx.globalAlpha = 1;
    }
    addEventListener('resize', resizeGlobalSnow); resizeGlobalSnow(); requestAnimationFrame(animateGlobalSnow);

    // 2. BOOKSHELF LIBRARY + OPEN BOOK MODAL
    const libraryEl = document.getElementById('library');
    const bookcaseStage = document.getElementById('bookcase-stage');
    const bookcaseImg = document.getElementById('bookcase-img');
    const libraryMissing = document.getElementById('library-missing');
    const fxCanvas = document.getElementById('library-fx');
    const fxCtx = fxCanvas.getContext('2d');
    const hotspots = [...document.querySelectorAll('.book-hotspot')];

    bookcaseImg.addEventListener('error', () => {
      bookcaseImg.style.display = 'none'; libraryMissing.classList.add('is-visible');
    });

    const bookModal = document.getElementById('book-modal');
    const bookFrame = document.getElementById('book-frame');
    const bookSpread = document.getElementById('book-spread');
    const flyingBook = document.getElementById('flying-book');
    const pageHeaderLeft = document.getElementById('page-header-left');
    const pageHeaderRight = document.getElementById('page-header-right');
    const pageBodyLeft = document.getElementById('page-body-left');
    const pageBodyRight = document.getElementById('page-body-right');
    const btnClose = document.getElementById('book-close');
    const btnPrev = document.getElementById('book-prev');
    const btnNext = document.getElementById('book-next');

    const openedBooks = new Set();
    let allReadCelebrated = false, activeBookId = null, activeHotspot = null;
    let currentPages = [], currentPageIndex = 0, isAnimatingBook = false, libraryInView = false;

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(entries => { libraryInView = entries[0].isIntersecting; }, { threshold: 0.02 }).observe(libraryEl);
    } else { libraryInView = true; }

    const HEART_PIXELS = [[0,1,1,0,1,1,0],[1,1,1,1,1,1,1],[1,1,1,1,1,1,1],[0,1,1,1,1,1,0],[0,0,1,1,1,0,0],[0,0,0,1,0,0,0]];
    function drawPixelHeart(c, x, y, size, color, alpha) {
      c.save(); c.globalAlpha = alpha; c.fillStyle = color;
      const ox = x - (7 * size) / 2, oy = y - (6 * size) / 2;
      for (let r = 0; r < 6; r++) for (let col = 0; col < 7; col++) if (HEART_PIXELS[r][col]) c.fillRect(Math.round(ox + col * size), Math.round(oy + r * size), Math.ceil(size), Math.ceil(size));
      c.restore();
    }

    let fxW = 0, fxH = 0;
    const fxParticles = [], fxHearts = [];
    let lastIdleSpawn = 0, lastHeartSpawn = 0;
    function resizeFx() {
      const rect = bookcaseStage.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      fxW = rect.width; fxH = rect.height;
      fxCanvas.width = fxW * dpr; fxCanvas.height = fxH * dpr;
      fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function spawnBookSpark(hotspot, isBurst = false) {
      if (!hotspot || !hotspot.style.left || !hotspot.style.top) return;
      const xPct = parseFloat(hotspot.style.left) / 100, yPct = parseFloat(hotspot.style.top) / 100;
      const opened = hotspot.classList.contains('is-opened');
      const colors = opened ? ['#ffd54a', '#ffea8a', '#f59e0b'] : ['#d86cff', '#f0abfc', '#a855f7'];
      const count = isBurst ? 16 : 1;
      for (let i = 0; i < count && fxParticles.length < 160; i++) {
        const a = isBurst ? rand(0, Math.PI * 2) : rand(-Math.PI * 0.75, -Math.PI * 0.25);
        const s = isBurst ? rand(1.4, 4.2) : rand(0.3, 0.75);
        fxParticles.push({ x: xPct * fxW + rand(-fxW * 0.015, fxW * 0.015), y: yPct * fxH + rand(-fxH * 0.015, fxH * 0.015), vx: Math.cos(a) * s, vy: Math.sin(a) * s, size: isBurst ? rand(3, 6) : rand(2.5, 4.5), color: colors[(Math.random() * colors.length) | 0], life: isBurst ? rand(26, 48) : rand(38, 65) });
      }
    }
    function spawnCharacterHeart(burst = false) {
      const count = burst ? 18 : 1;
      for (let i = 0; i < count && fxHearts.length < 40; i++) {
        fxHearts.push({ x: fxW * (burst ? rand(0.62, 0.85) : rand(0.69, 0.79)), y: fxH * (burst ? rand(0.08, 0.26) : rand(0.11, 0.2)), vx: burst ? rand(-1.6, 1.6) : rand(-0.25, 0.25), vy: burst ? rand(-2.8, -0.9) : rand(-0.9, -0.45), size: burst ? rand(2.2, 3.8) : rand(1.8, 2.8), color: Math.random() < 0.25 ? '#ff6b81' : '#e11d48', life: burst ? rand(65, 110) : rand(55, 90) });
      }
    }
    function animateFx(now) {
      requestAnimationFrame(animateFx);
      if (!libraryInView) return;
      if (!fxW || !fxH) resizeFx();
      fxCtx.clearRect(0, 0, fxW, fxH);
      if (!reduceMotion && activeBookId === null) {
        if (now - lastIdleSpawn > 240) { lastIdleSpawn = now; spawnBookSpark(hotspots[(Math.random() * hotspots.length) | 0], false); }
        if (now - lastHeartSpawn > 2600) { lastHeartSpawn = now; spawnCharacterHeart(false); }
      }
      for (let i = fxParticles.length - 1; i >= 0; i--) {
        const p = fxParticles[i]; p.x += p.vx; p.y += p.vy; p.life -= 1;
        if (p.life <= 0) { fxParticles.splice(i, 1); continue; }
        fxCtx.globalAlpha = Math.max(0, Math.min(1, p.life / 22)); fxCtx.fillStyle = p.color;
        fxCtx.fillRect(Math.round(p.x), Math.round(p.y), Math.round(p.size), Math.round(p.size));
      }
      fxCtx.globalAlpha = 1;
      for (let i = fxHearts.length - 1; i >= 0; i--) {
        const h = fxHearts[i]; h.x += h.vx; h.y += h.vy; h.life -= 1;
        if (h.life <= 0) { fxHearts.splice(i, 1); continue; }
        drawPixelHeart(fxCtx, h.x, h.y, h.size, h.color, Math.max(0, Math.min(1, h.life / 28)));
      }
    }
    bookcaseImg.addEventListener('load', resizeFx);
    if (bookcaseImg.complete) resizeFx();
    addEventListener('resize', resizeFx);
    requestAnimationFrame(animateFx);

    const isPhoneView = () => window.innerWidth <= 768;
    function appendFormattedParagraph(container, text, withMargin) {
      const p = document.createElement('p');
      if (withMargin) p.style.margin = '0 0 12px';
      const parts = text.split(/(\*\*[^*]+\*\*)/g);
      for (const part of parts) {
        if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
          const strong = document.createElement('strong');
          strong.textContent = part.slice(2, -2);
          p.appendChild(strong);
        } else if (part) {
          p.appendChild(document.createTextNode(part));
        }
      }
      container.appendChild(p);
    }
    function paginateLetter(letter) {
      const sampleBody = pageBodyLeft, style = getComputedStyle(sampleBody);
      const width = sampleBody.clientWidth || 320, maxHeight = sampleBody.clientHeight || 360;
      const measurer = document.createElement('div');
      Object.assign(measurer.style, { position: 'fixed', left: '-9999px', top: '0', width: width + 'px', fontFamily: style.fontFamily, fontSize: style.fontSize, lineHeight: style.lineHeight, whiteSpace: 'pre-wrap', wordWrap: 'break-word', visibility: 'hidden' });
      document.body.appendChild(measurer);
      const paragraphs = letter.body.split('\n\n'), pages = [];
      let pageParas = [], includeTitle = true;
      function fits(candidateParas, withTitle) {
        measurer.innerHTML = '';
        if (withTitle) { const h = document.createElement('div'); h.className = 'book-letter-title'; h.textContent = letter.title; measurer.appendChild(h); }
        for (const text of candidateParas) appendFormattedParagraph(measurer, text, true);
        if (measurer.lastElementChild) measurer.lastElementChild.style.marginBottom = '0';
        return measurer.scrollHeight <= maxHeight;
      }
      for (const para of paragraphs) {
        if (fits([...pageParas, para], includeTitle)) { pageParas.push(para); continue; }
        const words = para.split(/\s+/); let currentChunk = '';
        for (const word of words) {
          const testChunk = currentChunk ? currentChunk + ' ' + word : word;
          if (fits([...pageParas, testChunk], includeTitle)) currentChunk = testChunk;
          else {
            if (currentChunk) pageParas.push(currentChunk);
            if (pageParas.length > 0 || includeTitle) { pages.push({ title: includeTitle ? letter.title : null, paragraphs: pageParas }); includeTitle = false; pageParas = []; }
            currentChunk = word;
          }
        }
        if (currentChunk) pageParas.push(currentChunk);
      }
      if (pageParas.length > 0 || pages.length === 0) pages.push({ title: includeTitle ? letter.title : null, paragraphs: pageParas });
      document.body.removeChild(measurer);
      return pages;
    }
    function renderPageContent(headerEl, bodyEl, pageData, pageNum, totalPages) {
      if (!pageData) { headerEl.textContent = ''; bodyEl.innerHTML = ''; return; }
      headerEl.textContent = `Page ${pageNum} of ${totalPages}`; bodyEl.innerHTML = '';
      if (pageData.title) { const t = document.createElement('div'); t.className = 'book-letter-title'; t.textContent = pageData.title; bodyEl.appendChild(t); }
      for (const text of pageData.paragraphs) appendFormattedParagraph(bodyEl, text, false);
    }
    function renderSpread() {
      const total = currentPages.length;
      if (isPhoneView()) {
        renderPageContent(pageHeaderLeft, pageBodyLeft, currentPages[currentPageIndex], currentPageIndex + 1, total);
        renderPageContent(pageHeaderRight, pageBodyRight, null, 0, total);
        btnPrev.disabled = currentPageIndex <= 0; btnNext.disabled = currentPageIndex >= total - 1;
      } else {
        if (currentPageIndex % 2 !== 0) currentPageIndex = Math.max(0, currentPageIndex - 1);
        renderPageContent(pageHeaderLeft, pageBodyLeft, currentPages[currentPageIndex], currentPageIndex + 1, total);
        renderPageContent(pageHeaderRight, pageBodyRight, currentPages[currentPageIndex + 1] || null, currentPageIndex + 2, total);
        btnPrev.disabled = currentPageIndex <= 0; btnNext.disabled = currentPageIndex + 2 >= total;
      }
    }
    function turnPage(dir) {
      const step = isPhoneView() ? 1 : 2, nextIdx = currentPageIndex + dir * step;
      if (nextIdx < 0 || nextIdx >= currentPages.length) return;
      currentPageIndex = nextIdx; renderSpread();
      if (!reduceMotion) {
        const cls = dir > 0 ? 'is-turning-next' : 'is-turning-prev';
        bookSpread.classList.remove('is-turning-next', 'is-turning-prev'); void bookSpread.offsetWidth; bookSpread.classList.add(cls);
      }
    }
    function openBook(letterId, hotspot) {
      if (activeBookId !== null || isAnimatingBook) return;
      const letter = (window.LETTERS || []).find(l => l.id === letterId);
      if (!letter) return;
      activeBookId = letterId; activeHotspot = hotspot; spawnBookSpark(hotspot, true);
      bookFrame.classList.toggle('book-frame--newyear', letterId === 7);
      const startRect = hotspot.getBoundingClientRect();
      bookModal.classList.add('is-open'); bookModal.setAttribute('aria-hidden', 'false');
      currentPages = paginateLetter(letter); currentPageIndex = 0; renderSpread();
      if (reduceMotion) { btnClose.focus(); return; }
      isAnimatingBook = true;
      const targetRect = bookFrame.getBoundingClientRect();
      bookFrame.style.visibility = 'hidden';
      Object.assign(flyingBook.style, { display: 'block', opacity: '1', left: startRect.left + 'px', top: startRect.top + 'px', width: startRect.width + 'px', height: startRect.height + 'px' });
      void flyingBook.offsetWidth;
      Object.assign(flyingBook.style, { left: targetRect.left + 'px', top: targetRect.top + 'px', width: targetRect.width + 'px', height: targetRect.height + 'px' });
      setTimeout(() => { flyingBook.style.display = 'none'; bookFrame.style.visibility = 'visible'; isAnimatingBook = false; btnClose.focus(); }, 780);
    }
    function finalizeBookClose() {
      if (activeHotspot) { activeHotspot.classList.add('is-opened'); openedBooks.add(activeBookId); activeHotspot.focus(); }
      activeBookId = null; activeHotspot = null; isAnimatingBook = false;
      bookFrame.classList.remove('book-frame--newyear');
      if (openedBooks.size === 6 && !allReadCelebrated) { allReadCelebrated = true; spawnCharacterHeart(true); }
    }
    function closeBook() {
      if (activeBookId === null || isAnimatingBook) return;
      const hotspot = activeHotspot;
      if (reduceMotion || !hotspot) { bookModal.classList.remove('is-open'); bookModal.setAttribute('aria-hidden', 'true'); finalizeBookClose(); return; }
      isAnimatingBook = true;
      const fromRect = bookFrame.getBoundingClientRect(), toRect = hotspot.getBoundingClientRect();
      bookFrame.style.visibility = 'hidden';
      Object.assign(flyingBook.style, { display: 'block', opacity: '1', left: fromRect.left + 'px', top: fromRect.top + 'px', width: fromRect.width + 'px', height: fromRect.height + 'px' });
      void flyingBook.offsetWidth;
      bookModal.classList.remove('is-open'); bookModal.setAttribute('aria-hidden', 'true');
      Object.assign(flyingBook.style, { left: toRect.left + 'px', top: toRect.top + 'px', width: toRect.width + 'px', height: toRect.height + 'px', opacity: '0.25' });
      setTimeout(() => { flyingBook.style.display = 'none'; bookFrame.style.visibility = 'visible'; finalizeBookClose(); }, 780);
    }
    hotspots.forEach(btn => btn.addEventListener('click', () => openBook(Number(btn.dataset.letter), btn)));
    const nyLetterBtn = document.getElementById('newyear-letter-btn');
    if (nyLetterBtn) nyLetterBtn.addEventListener('click', () => openBook(7, nyLetterBtn));
    btnClose.addEventListener('click', closeBook);
    btnPrev.addEventListener('click', () => turnPage(-1));
    btnNext.addEventListener('click', () => turnPage(1));
    bookModal.addEventListener('click', e => { if (e.target === bookModal) closeBook(); });

    let swipeStartX = null, swipeStartY = null;
    bookSpread.addEventListener('pointerdown', e => { swipeStartX = e.clientX; swipeStartY = e.clientY; });
    bookSpread.addEventListener('pointerup', e => {
      if (swipeStartX === null) return;
      const dx = e.clientX - swipeStartX, dy = e.clientY - swipeStartY; swipeStartX = null; swipeStartY = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) turnPage(dx < 0 ? 1 : -1);
    });

    // 3. IRON GOLEM WITH A ROSE (golem-left.png + golem-right.png Walk, Lean, Heart & Petals)
    const golemSection = document.getElementById('golem-garden');
    const petalsCanvas = document.getElementById('golem-petals');
    const pCtx = petalsCanvas.getContext('2d');
    const golemPair = document.getElementById('golem-pair');
    const golemLeftImg = document.getElementById('golem-left-img');
    const golemRightImg = document.getElementById('golem-right-img');
    const golemMessage = document.getElementById('golem-message');
    const golemTypedQuote = document.getElementById('golem-typed-quote');

    golemLeftImg.addEventListener('error', () => {
      if (!golemLeftImg.dataset.fallback) {
        golemLeftImg.dataset.fallback = '1';
        golemLeftImg.src = 'love-website/images/iron-golem.png';
      }
    });
    golemRightImg.addEventListener('error', () => {
      if (!golemRightImg.dataset.fallback) {
        golemRightImg.dataset.fallback = '1';
        golemRightImg.src = 'love-website/images/iron-golem.png';
        golemRightImg.classList.add('is-flipped');
      }
    });

    function resizeGolemPetals() {
      const r = golemSection.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      petalsCanvas.width = r.width * dpr;
      petalsCanvas.height = r.height * dpr;
      pCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    addEventListener('resize', resizeGolemPetals);
    resizeGolemPetals();

    const petals = Array.from({ length: 18 }, () => ({
      x: rand(0, innerWidth), y: rand(0, innerHeight),
      vx: rand(-0.35, 0.35), vy: rand(0.4, 0.9), size: rand(4, 7), rot: rand(0, 6.28)
    }));
    const golemHearts = [];

    function drawMiniHeart(c, x, y, s, alpha) {
      c.save();
      c.globalAlpha = alpha;
      c.fillStyle = '#E62E49';
      c.fillRect(x - s, y - s, s, s);
      c.fillRect(x + s, y - s, s, s);
      c.fillRect(x - s * 1.5, y, s * 3, s);
      c.fillRect(x - s * 0.5, y + s, s, s);
      c.restore();
    }

    function burstGolemPetalsAndHearts() {
      const sr = golemSection.getBoundingClientRect();
      const pr = golemPair.getBoundingClientRect();
      const cx = (pr.left - sr.left) + pr.width * 0.5;
      const cy = (pr.top - sr.top) + pr.height * 0.36;
      for (let i = 0; i < 22; i++) {
        golemHearts.push({
          x: cx + rand(-42, 42), y: cy + rand(-24, 24),
          vx: rand(-2.2, 2.2), vy: rand(-3.4, -0.8),
          size: rand(3, 5), life: rand(60, 105)
        });
      }
      if (!reduceMotion) {
        spawnGlobalBurst(pr.left + pr.width * 0.5, pr.top + pr.height * 0.42, ['#E62E49', '#FFB347', '#FFF5E9'], 18);
      }
    }

    const golemQuoteText = '"Even golems know who to give their flowers to."';
    let golemTypedDone = false;
    function typeGolemQuote() {
      if (golemTypedDone) return;
      golemTypedDone = true;
      if (reduceMotion) {
        golemTypedQuote.textContent = golemQuoteText;
        return;
      }
      let i = 0;
      const timer = setInterval(() => {
        i += 1;
        golemTypedQuote.textContent = golemQuoteText.slice(0, i);
        if (i >= golemQuoteText.length) clearInterval(timer);
      }, 32);
    }

    let golemInView = false, golemSequenceStarted = false;
    function startGolemSequence() {
      if (golemSequenceStarted) return;
      golemSequenceStarted = true;
      if (reduceMotion) {
        golemPair.classList.add('is-leaning', 'is-met');
        golemMessage.classList.add('is-visible');
        typeGolemQuote();
        return;
      }
      golemPair.classList.add('is-walking');
      [300, 750, 1150].forEach(ms => {
        setTimeout(() => {
          const r = golemPair.getBoundingClientRect();
          spawnGlobalBurst(r.left + r.width * 0.28, r.bottom - 12, ['#FFF5E9', '#CFD8EE'], 5);
          spawnGlobalBurst(r.left + r.width * 0.72, r.bottom - 12, ['#FFF5E9', '#CFD8EE'], 5);
        }, ms);
      });
      setTimeout(() => {
        golemPair.classList.remove('is-walking');
        golemPair.classList.add('is-leaning');
      }, 1450);
      setTimeout(() => {
        golemPair.classList.add('is-met');
        golemMessage.classList.add('is-visible');
        burstGolemPetalsAndHearts();
        typeGolemQuote();
      }, 1900);
      setTimeout(() => {
        golemPair.classList.add('is-breathing');
      }, 2400);
    }

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(entries => {
        golemInView = entries[0].isIntersecting;
        if (golemInView) startGolemSequence();
      }, { threshold: 0.25 }).observe(golemSection);
    } else {
      golemInView = true;
      startGolemSequence();
    }

    function triggerGolemRoseTap() {
      if (!golemPair.classList.contains('is-met')) return;
      golemPair.classList.remove('is-met');
      void golemPair.offsetWidth;
      golemPair.classList.add('is-met');
      burstGolemPetalsAndHearts();
    }
    golemPair.addEventListener('click', triggerGolemRoseTap);
    golemPair.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        triggerGolemRoseTap();
      }
    });

    function renderGolemPetals(now) {
      requestAnimationFrame(renderGolemPetals);
      if (!golemInView) return;
      const t = now * 0.001;
      const pw = petalsCanvas.clientWidth, ph = petalsCanvas.clientHeight;
      pCtx.clearRect(0, 0, pw, ph);
      if (!reduceMotion) {
        for (const p of petals) {
          p.x += p.vx + Math.sin(t + p.rot) * 0.35;
          p.y += p.vy;
          if (p.y > ph + 10) { p.y = -10; p.x = rand(0, pw); }
          pCtx.fillStyle = 'rgba(230, 46, 73, 0.72)';
          pCtx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size * 0.75);
        }
      }
      for (let i = golemHearts.length - 1; i >= 0; i--) {
        const h = golemHearts[i];
        h.x += h.vx; h.y += h.vy; h.life -= 1;
        if (h.life <= 0) { golemHearts.splice(i, 1); continue; }
        drawMiniHeart(pCtx, h.x, h.y, h.size, Math.min(1, h.life / 30));
      }
    }
    requestAnimationFrame(renderGolemPetals);

    // 4. MINE A MEMORY
    const ORE_DATA = {
      diamond: { color: '#38e8f5', palette: ['#22d3ee', '#67e8f9', '#0891b2'], drop: '◆ Dropped: Diamond of Firsts', img: 'love-website/images/gallery/winter-1-pumpkins.webp', tag: 'DIAMOND ORE · OUR FIRST MEMORIES', title: 'Where Everything Sparked', note: 'Out of all the worlds we could have loaded into, somehow we found each other in this one — and every winter moment since has felt like treasure.' },
      gold: { color: '#facc15', palette: ['#fde047', '#f59e0b', '#fef08a'], drop: '★ Dropped: Golden Moment', img: 'love-website/images/gallery/hub-3-daisies.webp', tag: 'GOLD ORE · THE LITTLE MOMENTS', title: 'Quiet Days & Daisies', note: 'Even standing around doing nothing with you — picking flowers, laughing over nothing — turns ordinary days into my favourite memories.' },
      redstone: { color: '#ef4444', palette: ['#f87171', '#dc2626', '#fca5a5'], drop: '♥ Dropped: Glowing Redstone Heart', img: 'love-website/images/gallery/adventure-1-rose.webp', tag: 'REDSTONE ORE · WHAT MAKES US SPECIAL', title: 'Always Lit Up Around You', note: 'You bring warmth to every cold biome. No matter how far apart we are, you still make my whole world feel like home.' }
    };
    function drawOreTexture(cEl, oreColor) {
      const c = cEl.getContext('2d'), sz = 16; c.imageSmoothingEnabled = false;
      for (let y = 0; y < sz; y++) for (let x = 0; x < sz; x++) {
        const n = ((x * 37 + y * 17) % 19) - 9, v = 120 + n * 2;
        c.fillStyle = `rgb(${v},${v + 2},${v + 6})`; c.fillRect(x * 6, y * 6, 6, 6);
      }
      c.fillStyle = oreColor;
      [[2,3],[3,3],[3,4],[10,2],[11,2],[6,7],[7,7],[7,8],[12,9],[13,9],[4,12],[5,12],[10,13],[11,13]].forEach(([fx, fy]) => c.fillRect(fx * 6, fy * 6, 6, 6));
    }
    function crackSvgDataUri(stage) {
      const lines = ['<path d="M48 48 L36 30 M48 48 L64 38"/>', '<path d="M36 30 L20 22 M64 38 L78 24 M48 48 L42 70"/>', '<path d="M20 22 L8 12 M42 70 L30 86 M64 38 L86 58 M48 48 L18 56"/>'];
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><g stroke="#1b1410" stroke-width="4" stroke-linecap="square" fill="none">${lines.slice(0, stage).join('')}</g></svg>`;
      return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
    }

    const mineReveal = document.getElementById('mine-reveal');
    const mineDropBadge = document.getElementById('mine-drop-badge');
    const mineCardImg = document.getElementById('mine-card-img');
    const mineCardTag = document.getElementById('mine-card-tag');
    const mineCardTitle = document.getElementById('mine-card-title');
    const mineCardNote = document.getElementById('mine-card-note');

    document.querySelectorAll('.ore-block').forEach(btn => {
      const data = ORE_DATA[btn.dataset.ore];
      const cube = btn.querySelector('.ore-cube'), cracks = btn.querySelector('.ore-cracks');
      drawOreTexture(btn.querySelector('.ore-canvas'), data.color);
      let hits = 0, holdTimer = null;
      function strikeBlock() {
        if (btn.classList.contains('is-broken')) { showMemoryCard(data); return; }
        hits += 1; cube.classList.remove('is-shaking'); void cube.offsetWidth; cube.classList.add('is-shaking');
        const r = cube.getBoundingClientRect();
        spawnGlobalBurst(r.left + r.width / 2, r.top + r.height / 2, [data.color, '#94a3b8', '#cbd5e1'], 10);
        if (hits < 3) { cracks.style.opacity = '0.9'; cracks.style.backgroundImage = crackSvgDataUri(hits); }
        else {
          btn.classList.add('is-broken'); cracks.style.opacity = '0';
          spawnGlobalBurst(r.left + r.width / 2, r.top + r.height / 2, [...data.palette, '#ffffff'], 26);
          showMemoryCard(data);
        }
      }
      btn.addEventListener('pointerdown', () => { if (!btn.classList.contains('is-broken')) { clearInterval(holdTimer); holdTimer = setInterval(strikeBlock, 230); } });
      ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => btn.addEventListener(ev, () => clearInterval(holdTimer)));
      btn.addEventListener('click', strikeBlock);
    });
    function showMemoryCard(data) {
      mineReveal.hidden = false; mineDropBadge.textContent = data.drop;
      mineCardImg.src = data.img; mineCardImg.alt = data.title;
      mineCardTag.textContent = data.tag; mineCardTitle.textContent = data.title; mineCardNote.textContent = data.note;
    }

    // 5. THREE LECTERN SCENES + ITEM-FRAME VIEWER
    const LECTERN_SETS = [GALLERY_PHOTOS.slice(0, 3), GALLERY_PHOTOS.slice(3, 6), GALLERY_PHOTOS.slice(6, 9)];
    const itemModal = document.getElementById('item-frame-modal');
    const itemInner = document.getElementById('item-frame-inner');
    const itemImg = document.getElementById('item-frame-img');
    const itemCaption = document.getElementById('item-frame-caption');
    const itemClose = document.getElementById('item-frame-close');
    const itemControls = document.getElementById('item-frame-controls');
    const itemPrev = document.getElementById('item-frame-prev');
    const itemNext = document.getElementById('item-frame-next');
    const itemDots = document.getElementById('item-frame-dots');

    let framePhotos = [], frameIndex = 0, frameReturnFocus = null;
    function renderItemFrame() {
      const photo = framePhotos[frameIndex]; if (!photo) return;
      itemImg.classList.remove('is-turning'); void itemImg.offsetWidth; itemImg.classList.add('is-turning');
      itemImg.src = photo.src; itemImg.alt = photo.alt;
      itemCaption.textContent = photo.note || '';
      if (framePhotos.length > 1) {
        itemControls.hidden = false;
        [...itemDots.children].forEach((dotEl, idx) => dotEl.classList.toggle('is-active', idx === frameIndex));
      } else { itemControls.hidden = true; }
    }
    function openItemFrame(photos, startIndex = 0, returnEl = null) {
      framePhotos = photos; frameIndex = startIndex; frameReturnFocus = returnEl;
      itemDots.innerHTML = '';
      if (photos.length > 1) {
        photos.forEach((_, idx) => {
          const d = document.createElement('button'); d.type = 'button'; d.className = 'item-frame-dot';
          d.setAttribute('aria-label', `Photo ${idx + 1} of ${photos.length}`);
          d.addEventListener('click', () => { frameIndex = idx; renderItemFrame(); });
          itemDots.appendChild(d);
        });
      }
      renderItemFrame(); itemModal.classList.add('is-open'); itemModal.setAttribute('aria-hidden', 'false'); itemClose.focus();
    }
    function closeItemFrame() {
      if (!itemModal.classList.contains('is-open')) return;
      itemModal.classList.remove('is-open'); itemModal.setAttribute('aria-hidden', 'true');
      if (frameReturnFocus) frameReturnFocus.focus(); frameReturnFocus = null;
    }
    function stepItemFrame(dir) { if (framePhotos.length > 1) { frameIndex = (frameIndex + dir + framePhotos.length) % framePhotos.length; renderItemFrame(); } }
    itemClose.addEventListener('click', closeItemFrame);
    itemPrev.addEventListener('click', () => stepItemFrame(-1));
    itemNext.addEventListener('click', () => stepItemFrame(1));
    itemModal.addEventListener('click', e => { if (e.target === itemModal) closeItemFrame(); });

    let frameSwipeX = null;
    itemInner.addEventListener('pointerdown', e => { frameSwipeX = e.clientX; });
    itemInner.addEventListener('pointerup', e => {
      if (frameSwipeX === null) return;
      const dx = e.clientX - frameSwipeX; frameSwipeX = null;
      if (Math.abs(dx) > 40) stepItemFrame(dx < 0 ? 1 : -1);
    });

    function spawnLecternSparks(btn) {
      if (reduceMotion) return;
      const boxEl = btn.querySelector('.lectern-particles'), isLeft = btn.closest('.lectern-row--left') !== null, bx = isLeft ? 68 : 30;
      for (let i = 0; i < 10; i++) {
        const s = document.createElement('span'); s.className = 'lectern-spark';
        s.style.left = (bx + rand(-8, 8)) + '%'; s.style.top = (41 + rand(-4, 4)) + '%';
        s.style.setProperty('--sx', rand(-26, 26) + 'px'); s.style.setProperty('--sy', rand(-56, -24) + 'px');
        boxEl.appendChild(s); setTimeout(() => s.remove(), 880);
      }
    }
    document.querySelectorAll('.lectern-polaroids').forEach(container => {
      const setIdx = Number(container.dataset.polaroidSet);
      const photos = LECTERN_SETS[setIdx] || [];
      photos.forEach((photo, pIdx) => {
        const pBtn = document.createElement('button');
        pBtn.type = 'button';
        pBtn.className = 'polaroid-card';
        pBtn.setAttribute('aria-label', `View memory: ${photo.alt}`);
        pBtn.innerHTML = `<img src="${photo.src}" alt="${photo.alt}" loading="lazy">`;
        pBtn.addEventListener('click', () => openItemFrame(photos, pIdx, pBtn));
        container.appendChild(pBtn);
      });
    });

    document.querySelectorAll('.lectern-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.lectern);
        btn.classList.add('is-active'); spawnLecternSparks(btn);
        setTimeout(() => btn.classList.remove('is-active'), 450);
        openItemFrame(LECTERN_SETS[idx], 0, btn);
      });
    });

    // 6. CURVED LENS WEBGL GALLERY (Native Scroll + Drag + Trackpad; Vertical Wheel Scrolls Page!)
    const galleryEl = document.getElementById('gallery');
    const gglCanvas = document.getElementById('gallery-canvas');
    const gScroller = document.getElementById('gallery-scroller');
    const gSnapTrack = document.getElementById('gallery-snap-track');
    const gFallback = document.getElementById('gallery-fallback');
    const gFallbackImg = document.getElementById('gallery-fallback-img');
    const gCounter = document.getElementById('gallery-counter');
    const gProgress = document.getElementById('gallery-progress-fill');
    const gPrev = document.getElementById('gallery-prev');
    const gNext = document.getElementById('gallery-next');

    let galleryInView = false, galleryPos = GALLERY_PHOTOS.length, galleryTarget = GALLERY_PHOTOS.length, galleryVel = 0, galleryIntro = 0;
    let isAdjustingLoop = false;
    let gDragging = false, gDragStartX = 0, gStartScroll = 0, gDragMoved = false;

    function getGalleryCardSize(w, h) {
      const cardW = Math.min(w < 640 ? 0.82 * w : 0.42 * w, 0.68 * h);
      const cardH = cardW * (9 / 16);
      return { cardW, cardH, stride: cardW * 1.14 };
    }

    function getGalleryStride(w, h) {
      return getGalleryCardSize(w, h).stride;
    }

    function updateGalleryHud() {
      const count = GALLERY_PHOTOS.length;
      const idx = ((Math.round(galleryTarget) % count) + count) % count;
      gCounter.textContent = `${String(idx + 1).padStart(2, '0')} / ${String(count).padStart(2, '0')}`;
      gProgress.style.width = `${((idx + 1) / count) * 100}%`;
      if (gFallback.classList.contains('is-visible')) {
        gFallbackImg.src = GALLERY_PHOTOS[idx].src; gFallbackImg.alt = GALLERY_PHOTOS[idx].alt;
      }
    }

    function buildSnapSlots() {
      const rect = galleryEl.getBoundingClientRect();
      const w = rect.width || innerWidth, h = rect.height || innerHeight;
      const stride = getGalleryStride(w, h);
      const count = GALLERY_PHOTOS.length;
      const currentIdx = ((Math.round(galleryTarget) % count) + count) % count;

      gSnapTrack.innerHTML = '';
      gSnapTrack.style.paddingLeft = Math.max(0, (w - stride) / 2) + 'px';
      gSnapTrack.style.paddingRight = Math.max(0, (w - stride) / 2) + 'px';
      // 3 copies for seamless infinite horizontal looping in both directions
      for (let c = 0; c < 3; c++) {
        GALLERY_PHOTOS.forEach(() => {
          const slot = document.createElement('div');
          slot.className = 'gallery-snap-slot';
          slot.style.width = stride + 'px';
          gSnapTrack.appendChild(slot);
        });
      }
      isAdjustingLoop = true;
      galleryPos = galleryTarget = count + currentIdx;
      gScroller.scrollLeft = galleryTarget * stride;
      isAdjustingLoop = false;
    }
    buildSnapSlots();

    gScroller.addEventListener('scroll', () => {
      if (isAdjustingLoop) return;
      const rect = galleryEl.getBoundingClientRect();
      const stride = getGalleryStride(rect.width || innerWidth, rect.height || innerHeight);
      const count = GALLERY_PHOTOS.length;
      const cycleW = count * stride;

      if (gScroller.scrollLeft < cycleW * 0.5) {
        isAdjustingLoop = true;
        gScroller.scrollLeft += cycleW;
        galleryPos += count;
        galleryTarget += count;
        if (typeof gStartScroll === 'number') gStartScroll += cycleW;
        isAdjustingLoop = false;
      } else if (gScroller.scrollLeft >= cycleW * 1.5) {
        isAdjustingLoop = true;
        gScroller.scrollLeft -= cycleW;
        galleryPos -= count;
        galleryTarget -= count;
        if (typeof gStartScroll === 'number') gStartScroll -= cycleW;
        isAdjustingLoop = false;
      }

      const nextTarget = gScroller.scrollLeft / Math.max(1, stride);
      galleryVel = (nextTarget - galleryTarget) * 18;
      galleryTarget = nextTarget;
      updateGalleryHud();
    }, { passive: true });

    function galleryStep(dir) {
      const rect = galleryEl.getBoundingClientRect();
      const stride = getGalleryStride(rect.width || innerWidth, rect.height || innerHeight);
      const nextSlot = Math.round(galleryTarget) + dir;
      gScroller.scrollTo({ left: nextSlot * stride, behavior: reduceMotion ? 'auto' : 'smooth' });
    }
    gPrev.addEventListener('click', () => galleryStep(-1));
    gNext.addEventListener('click', () => galleryStep(1));
    gFallbackImg.addEventListener('click', () => {
      const count = GALLERY_PHOTOS.length, idx = ((Math.round(galleryTarget) % count) + count) % count;
      openItemFrame([GALLERY_PHOTOS[idx]], 0, gFallbackImg);
    });

    const gl = gglCanvas.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: true });
    if (!gl) {
      gglCanvas.style.display = 'none'; gFallback.classList.add('is-visible'); updateGalleryHud();
    } else {
      const VERT_SRC = `
attribute vec2 aPos;
uniform vec2 uRes,uSize; uniform float uX,uBend,uVel,uIntro,uLift;
varying vec2 vUv; varying float vX;
void main(){
  vec2 p=vec2(uX+(aPos.x-.5)*uSize.x,(aPos.y-.5)*uSize.y);
  p.y-=(1.-uIntro)*uSize.y*.9;
  vec2 n=p/(uRes*.5);
  float x=clamp(n.x,-1.4,1.4);
  n.y*=1.+uBend*x*x;
  n.y+=uVel*.05*sin(aPos.x*3.14159)*(aPos.y-.5);
  n.x*=1.-.06*uBend*x*x; n.y+=uLift;
  vUv=aPos; vX=x;
  gl_Position=vec4(n,0.,1.);
}`;
const FRAG_SRC = `
precision highp float;
uniform sampler2D uTex; uniform vec2 uSize; uniform float uAspect,uVel,uIntro,uShift;
varying vec2 vUv; varying float vX;
float box(vec2 q,vec2 b,float r){vec2 d=abs(q)-b+r;return length(max(d,0.))+min(max(d.x,d.y),0.)-r;}
void main(){
  float a=uSize.x/uSize.y; vec2 uv=vUv-.5;
  if(uAspect>a)uv.x*=a/uAspect; else uv.y*=uAspect/a;
  uv=uv/1.12+.5; uv.x+=uShift;
  float ca=(.0012+.0045*vX*vX)*(1.+abs(uVel)*1.2);
  vec3 c=vec3(texture2D(uTex,uv+vec2(ca,0.)).r,texture2D(uTex,uv).g,texture2D(uTex,uv-vec2(ca,0.)).b);
  vec2 fp=abs(vUv-.5);
  if(fp.x>.455||fp.y>.462){ c=mix(vec3(.48,.31,.16),vec3(.36,.22,.11),step(.478,max(fp.x,fp.y))); }
  c*=1.-.38*min(1.,vX*vX);
  float al=smoothstep(.75,-.75,box((vUv-.5)*uSize,uSize*.5,14.))*uIntro;
  gl_FragColor=vec4(c*al,al);
}`;
      function compileShader(type, src) { const sh = gl.createShader(type); gl.shaderSource(sh, src); gl.compileShader(sh); return sh; }
      const prog = gl.createProgram();
      gl.attachShader(prog, compileShader(gl.VERTEX_SHADER, VERT_SRC));
      gl.attachShader(prog, compileShader(gl.FRAGMENT_SHADER, FRAG_SRC));
      gl.linkProgram(prog); gl.useProgram(prog);

      const colsGrid = 36, rowsGrid = 12, verts = [], indices = [];
      for (let y = 0; y <= rowsGrid; y++) for (let x = 0; x <= colsGrid; x++) verts.push(x / colsGrid, y / rowsGrid);
      for (let y = 0; y < rowsGrid; y++) for (let x = 0; x < colsGrid; x++) {
        const i = y * (colsGrid + 1) + x; indices.push(i, i + 1, i + colsGrid + 1, i + 1, i + colsGrid + 2, i + colsGrid + 1);
      }
      const vbo = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, vbo); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(verts), gl.STATIC_DRAW);
      const aPos = gl.getAttribLocation(prog, 'aPos'); gl.enableVertexAttribArray(aPos); gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
      const ibo = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(indices), gl.STATIC_DRAW);
      const indexCount = indices.length;

      const uRes = gl.getUniformLocation(prog, 'uRes'), uSize = gl.getUniformLocation(prog, 'uSize'),
            uX = gl.getUniformLocation(prog, 'uX'), uBend = gl.getUniformLocation(prog, 'uBend'),
            uVel = gl.getUniformLocation(prog, 'uVel'), uIntro = gl.getUniformLocation(prog, 'uIntro'),
            uLift = gl.getUniformLocation(prog, 'uLift'), uAspect = gl.getUniformLocation(prog, 'uAspect'),
            uShift = gl.getUniformLocation(prog, 'uShift'), uTex = gl.getUniformLocation(prog, 'uTex');

      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

      const textures = GALLERY_PHOTOS.map(() => {
        const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([168, 117, 79, 255]));
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        return { tex: t, aspect: 0.8 };
      });
      let texturesLoaded = false;
      function loadGalleryTextures() {
        if (texturesLoaded) return; texturesLoaded = true;
        GALLERY_PHOTOS.forEach((photo, idx) => {
          const img = new Image();
          img.onload = () => {
            textures[idx].aspect = img.naturalWidth / Math.max(1, img.naturalHeight);
            gl.bindTexture(gl.TEXTURE_2D, textures[idx].tex);
            gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
            gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
          };
          img.src = photo.src;
        });
      }

      let gScreenW = innerWidth, gScreenH = innerHeight;
      function resizeGallery() {
        const rect = galleryEl.getBoundingClientRect();
        gScreenW = rect.width || innerWidth; gScreenH = rect.height || innerHeight;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        gglCanvas.width = gScreenW * dpr; gglCanvas.height = gScreenH * dpr;
        gl.viewport(0, 0, gglCanvas.width, gglCanvas.height);
        buildSnapSlots();
      }
      addEventListener('resize', resizeGallery); resizeGallery();

      gScroller.addEventListener('pointerdown', e => {
        if (e.pointerType === 'touch') return;
        gDragging = true; gDragStartX = e.clientX; gStartScroll = gScroller.scrollLeft; gDragMoved = false;
        gScroller.classList.add('is-dragging'); gScroller.setPointerCapture(e.pointerId);
      });
      gScroller.addEventListener('pointermove', e => {
        if (!gDragging) return;
        const dx = e.clientX - gDragStartX;
        if (Math.abs(dx) > 6) gDragMoved = true;
        gScroller.scrollLeft = gStartScroll - dx;
      });
      function endGalleryDrag(e) {
        if (!gDragging) return;
        gDragging = false; gScroller.classList.remove('is-dragging');
        if (!gDragMoved) {
          const rect = gScroller.getBoundingClientRect(), cx = e.clientX - (rect.left + rect.width / 2);
          const { cardW } = getGalleryCardSize(gScreenW, gScreenH);
          if (Math.abs(cx) <= cardW * 0.55) {
            const count = GALLERY_PHOTOS.length, idx = ((Math.round(galleryTarget) % count) + count) % count;
            openItemFrame([GALLERY_PHOTOS[idx]], 0, gScroller);
          }
        }
      }
      gScroller.addEventListener('pointerup', endGalleryDrag);
      gScroller.addEventListener('pointercancel', endGalleryDrag);
      // Also allow touch tap on centre card
      gScroller.addEventListener('click', e => {
        if (gDragMoved) return;
        const rect = gScroller.getBoundingClientRect(), cx = e.clientX - (rect.left + rect.width / 2);
        const { cardW } = getGalleryCardSize(gScreenW, gScreenH);
        if (Math.abs(cx) <= cardW * 0.55) {
          const count = GALLERY_PHOTOS.length, idx = ((Math.round(galleryTarget) % count) + count) % count;
          openItemFrame([GALLERY_PHOTOS[idx]], 0, gScroller);
        }
      });

      if ('IntersectionObserver' in window) {
        new IntersectionObserver(entries => {
          galleryInView = entries[0].isIntersecting;
          if (galleryInView) loadGalleryTextures();
        }, { threshold: 0.05 }).observe(galleryEl);
      } else { galleryInView = true; loadGalleryTextures(); }

      let lastTime = performance.now();
      function renderGallery(now) {
        requestAnimationFrame(renderGallery);
        const dt = Math.min(0.05, (now - lastTime) / 1000); lastTime = now;
        if (!galleryInView) return;
        galleryIntro = reduceMotion ? 1 : Math.min(1, galleryIntro + dt * 1.4);
        if (!gDragging) {
          const a = (galleryTarget - galleryPos) * 121 - galleryVel * 22;
          galleryVel += a * dt; galleryPos += galleryVel * dt;
        }
        gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
        const { cardW, cardH, stride } = getGalleryCardSize(gScreenW, gScreenH);
        const lift = gScreenW < 640 ? 0.3 : 0.15;
        gl.uniform2f(uRes, gScreenW, gScreenH); gl.uniform2f(uSize, cardW, cardH);
        gl.uniform1f(uBend, 0.55); gl.uniform1f(uVel, Math.max(-2.5, Math.min(2.5, galleryVel)));
        gl.uniform1f(uIntro, galleryIntro); gl.uniform1f(uLift, lift); gl.uniform1i(uTex, 0);

        const count = GALLERY_PHOTOS.length, centerIdx = Math.round(galleryPos);
        for (let offset = -3; offset <= 3; offset++) {
          const slot = centerIdx + offset, photoIdx = ((slot % count) + count) % count, x = (slot - galleryPos) * stride;
          gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, textures[photoIdx].tex);
          gl.uniform1f(uX, x); gl.uniform1f(uAspect, textures[photoIdx].aspect);
          gl.uniform1f(uShift, Math.max(-0.08, Math.min(0.08, (x / Math.max(1, gScreenW)) * 0.08)));
          gl.drawElements(gl.TRIANGLES, indexCount, gl.UNSIGNED_SHORT, 0);
        }
      }
      updateGalleryHud(); requestAnimationFrame(renderGallery);
    }

    // Global keyboard controls
    addEventListener('keydown', e => {
      if (itemModal.classList.contains('is-open')) {
        if (e.key === 'Escape') closeItemFrame();
        else if (e.key === 'ArrowRight') stepItemFrame(1);
        else if (e.key === 'ArrowLeft') stepItemFrame(-1);
        return;
      }
      if (activeBookId !== null) {
        if (e.key === 'Escape') closeBook();
        else if (e.key === 'ArrowRight') turnPage(1);
        else if (e.key === 'ArrowLeft') turnPage(-1);
        return;
      }
      if (galleryInView) {
        if (e.key === 'ArrowRight') galleryStep(1);
        else if (e.key === 'ArrowLeft') galleryStep(-1);
      }
    });

    // =========================================================
    // 6B. US, OUTSIDE THE BLOCKS (Editable Real-Photos Polaroid Stack)
    // =========================================================
    const PRIVATE_MEDIA_BASE = window.location.hostname.endsWith('github.io')
      ? 'https://linnap-minecraft-love-story.vercel.app/'
      : '';

    const REAL_PHOTOS = [
      { src: PRIVATE_MEDIA_BASE + 'love-website/real-photos/photo-1.jpg', caption: 'That fit though' },
      { src: PRIVATE_MEDIA_BASE + 'love-website/real-photos/photo-2.jpg', caption: 'This smile though' },
      { src: PRIVATE_MEDIA_BASE + 'love-website/real-photos/photo-3.jpg', caption: 'Us ❤️' },
      { src: PRIVATE_MEDIA_BASE + 'love-website/real-photos/photo-4.jpg', caption: "I'd replay this day" },
      { src: PRIVATE_MEDIA_BASE + 'love-website/real-photos/photo-5.jpg', caption: 'My player two' },
      { src: PRIVATE_MEDIA_BASE + 'love-website/real-photos/photo-6.jpg', caption: 'That fit though' },
      { src: PRIVATE_MEDIA_BASE + 'love-website/real-photos/photo-7.jpg', caption: 'This smile though' },
      { src: PRIVATE_MEDIA_BASE + 'love-website/real-photos/photo-8.jpg', caption: 'Us ❤️' },
      { src: PRIVATE_MEDIA_BASE + 'love-website/real-photos/photo-9.jpg', caption: "I'd replay this day" }
    ];

    const polaroidStack = document.getElementById('polaroid-stack');
    const polaroidShuffle = document.getElementById('polaroid-shuffle');
    const polaroidCounter = document.getElementById('polaroid-counter');
    let stackOrder = REAL_PHOTOS.map((item, i) => ({ ...item, idx: i + 1 }));
    let stackBusy = false;

    const STACK_TILTS = [0, -4.5, 3.8, -2.5, 5.2, -3.2, 2.4, -4, 3];

    function renderPolaroidStack() {
      polaroidStack.innerHTML = '';
      const total = stackOrder.length;
      // Render from back to front so index 0 is on top
      for (let i = total - 1; i >= 0; i--) {
        const item = stackOrder[i];
        const card = document.createElement('div');
        card.className = 'stack-card';
        card.setAttribute('role', 'button');
        card.setAttribute('tabindex', i === 0 ? '0' : '-1');
        card.setAttribute('aria-label', `${item.caption}. Tap or swipe to next photo.`);

        const tilt = STACK_TILTS[i % STACK_TILTS.length];
        const offsetY = Math.min(i, 4) * 3;
        const offsetX = (i % 2 === 0 ? 1 : -1) * Math.min(i, 3) * 2;
        card.style.zIndex = total - i;
        card.style.transform = `translate(${offsetX}px, ${offsetY}px) rotate(${tilt}deg)`;

        card.innerHTML = `<div class="stack-photo-box"><img src="${item.src}" alt="${item.caption}" loading="lazy"></div><p class="stack-caption">${item.caption}</p>`;

        if (i === 0) attachTopCardHandlers(card);
        polaroidStack.appendChild(card);
      }
      polaroidCounter.textContent = `${stackOrder[0].idx} / ${total} · Tap or swipe card`;
    }

    function cycleTopCard(dir = 1) {
      if (stackBusy) return;
      const topCard = polaroidStack.lastElementChild;
      if (!topCard) return;

      const r = topCard.getBoundingClientRect();
      if (!reduceMotion) {
        spawnGlobalBurst(r.left + r.width / 2, r.top + r.height / 2, ['#E62E49', '#F2A7BC', '#FF7B93'], 10);
      }

      if (reduceMotion) {
        stackOrder.push(stackOrder.shift());
        renderPolaroidStack();
        return;
      }

      stackBusy = true;
      topCard.classList.add(dir < 0 ? 'is-flying-left' : 'is-flying-right');
      setTimeout(() => {
        stackOrder.push(stackOrder.shift());
        stackBusy = false;
        renderPolaroidStack();
      }, 320);
    }

    function attachTopCardHandlers(card) {
      let startX = null, curDx = 0, dragged = false;
      card.addEventListener('pointerdown', e => {
        if (stackBusy) return;
        startX = e.clientX; curDx = 0; dragged = false;
        card.style.transition = 'none';
        card.setPointerCapture(e.pointerId);
      });
      card.addEventListener('pointermove', e => {
        if (startX === null) return;
        curDx = e.clientX - startX;
        if (Math.abs(curDx) > 8) dragged = true;
        card.style.transform = `translate(${curDx}px, ${-Math.abs(curDx) * 0.08}px) rotate(${curDx * 0.06}deg)`;
      });
      function finishDrag() {
        if (startX === null) return;
        startX = null;
        card.style.transition = '';
        if (Math.abs(curDx) > 55) {
          cycleTopCard(curDx < 0 ? -1 : 1);
        } else if (!dragged) {
          cycleTopCard(1);
        } else {
          card.style.transform = 'translate(0px, 0px) rotate(0deg)';
        }
      }
      card.addEventListener('pointerup', finishDrag);
      card.addEventListener('pointercancel', finishDrag);
      card.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          cycleTopCard(1);
        }
      });
    }

    polaroidShuffle.addEventListener('click', () => {
      if (stackBusy) return;
      stackBusy = true;
      const cards = [...polaroidStack.children];
      if (!reduceMotion) {
        cards.forEach((c, idx) => {
          c.classList.add('is-shuffling');
          const fanX = (idx - cards.length / 2) * 26;
          const fanRot = (idx - cards.length / 2) * 7;
          c.style.transform = `translate(${fanX}px, -18px) rotate(${fanRot}deg)`;
        });
      }
      setTimeout(() => {
        for (let i = stackOrder.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [stackOrder[i], stackOrder[j]] = [stackOrder[j], stackOrder[i]];
        }
        stackBusy = false;
        renderPolaroidStack();
      }, reduceMotion ? 0 : 380);
    });

    renderPolaroidStack();

    // GiftReveal — fancy-ui (https://github.com/RamaHerbin/fancy-ui, react 0.8.0). MIT License, Copyright (c) 2025 RamaHerbin.
    const giftRoot = document.getElementById('skin-gift-reveal');
    const giftBtn = document.getElementById('gift-open-btn');
    const giftContent = document.getElementById('gift-reveal-content');
    const giftBelowLabel = document.getElementById('gift-below-label');
    const skinIosHint = document.getElementById('skin-ios-hint');

    const isIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent) ||
      (navigator.maxTouchPoints > 1 && /Mac/i.test(navigator.platform));
    if (isIOS && skinIosHint) skinIosHint.hidden = false;

    function applyGiftRevealTiming() {
      const T = { micro: 80, fast: 150, base: 300, exit: 200, entrance: 600 };
      const openPhases = reduceMotion
        ? ['anticipate', 'untie', 'lid', 'burst', 'reveal'].map(name => ({ name, start: 0, duration: T.base }))
        : [
            { name: 'anticipate', start: 0, duration: T.base + T.fast },
            { name: 'untie', start: T.base, duration: T.entrance },
            { name: 'lid', start: T.base * 3, duration: T.entrance + T.base },
            { name: 'burst', start: T.base * 3 + T.fast, duration: T.entrance + T.base },
            { name: 'reveal', start: T.base * 4, duration: T.entrance + T.base }
          ];
      const closePhases = reduceMotion
        ? openPhases
        : [
            { name: 'reveal', start: 0, duration: T.exit },
            { name: 'burst', start: 0, duration: T.exit },
            { name: 'lid', start: T.fast, duration: T.base + T.fast },
            { name: 'untie', start: T.base + T.fast, duration: T.base },
            { name: 'anticipate', start: 0, duration: 0 }
          ];
      openPhases.forEach(p => {
        giftRoot.style.setProperty(`--gr-o-${p.name}-delay`, p.start + 'ms');
        giftRoot.style.setProperty(`--gr-o-${p.name}-dur`, p.duration + 'ms');
      });
      closePhases.forEach(p => {
        giftRoot.style.setProperty(`--gr-c-${p.name}-delay`, p.start + 'ms');
        giftRoot.style.setProperty(`--gr-c-${p.name}-dur`, p.duration + 'ms');
      });
      if (reduceMotion) giftRoot.setAttribute('data-motion', 'reduced');
      else giftRoot.removeAttribute('data-motion');
    }
    applyGiftRevealTiming();
    reducedMotionMQ.addEventListener('change', applyGiftRevealTiming);

    let giftOpened = false;
    giftBtn.addEventListener('click', () => {
      if (giftOpened) return;
      giftOpened = true;
      giftRoot.setAttribute('data-animate', '');
      giftRoot.setAttribute('data-open', '');
      giftBtn.setAttribute('aria-expanded', 'true');
      giftBtn.setAttribute('aria-disabled', 'true');
      giftContent.setAttribute('aria-hidden', 'false');
      giftContent.removeAttribute('inert');
      if (giftBelowLabel) giftBelowLabel.style.opacity = '0';

      if (!reduceMotion) {
        setTimeout(() => {
          const r = giftRoot.getBoundingClientRect();
          spawnGlobalBurst(r.left + r.width / 2, r.top + r.height * 0.45, ['#E62E49', '#F2A7BC', '#FFD28A'], 16);
        }, 900);
      }
    });

    // =========================================================
    // 7. ROMANTIC QUIZ (Minecraft Inventory + Enchantment Rows + XP Bar)
    // =========================================================
    const QUIZ_DATA = [
      {
        q: 'When did we first text on Xbox?',
        options: ['14 June 2026', '23 July 2026', '3 October 2026', '12 August 2026'],
        answer: '23 July 2026'
      },
      {
        q: 'When did we get into a relationship?',
        options: ['23 July 2026', '19 September 2026', '3 October 2026', '14 November 2026'],
        answer: '3 October 2026'
      },
      {
        q: 'Who proposed?',
        options: ['Linnap', 'Saami', 'Alien', 'Cat'],
        answer: 'Saami'
      },
      {
        q: 'What do I like about you?',
        options: ['Only your BedWars clutch', 'Just your jokes', 'Everything', 'Only when you let me win'],
        answer: 'Everything'
      },
      {
        q: "What do I like doing when we're together?",
        options: ['Sitting quietly in a corner', 'Irritating you for no reason.', 'Mining dirt for three hours', 'Ignoring your messages'],
        answer: 'Irritating you for no reason.'
      },
      {
        q: "What's one thing I like about you?",
        options: ['Your face', 'Your hair', 'Your Minecraft skin', 'Your eyes'],
        answer: 'Your hair'
      }
    ];

    const SLOT_RUNES = ['Ⅰ', 'Ⅱ', 'Ⅲ', 'Ⅳ'];
    const quizPlayView = document.getElementById('quiz-play-view');
    const quizProgressText = document.getElementById('quiz-progress-text');
    const enchantStage = document.getElementById('enchant-stage');
    const quizQuestionText = document.getElementById('quiz-question-text');
    const quizOptionsEl = document.getElementById('quiz-options');
    const quizNextBtn = document.getElementById('quiz-next-btn');
    const quizError = document.getElementById('quiz-error');
    const quizResults = document.getElementById('quiz-results');
    const quizScoreBanner = document.getElementById('quiz-score-banner');
    const quizWrongList = document.getElementById('quiz-wrong-list');
    const quizRetryBtn = document.getElementById('quiz-retry-btn');
    const quizContinueBtn = document.getElementById('quiz-continue-btn');
    const quizXpWrap = document.getElementById('quiz-xp-wrap');
    const quizXpLevel = document.getElementById('quiz-xp-level');
    const quizXpTrack = document.getElementById('quiz-xp-track');
    const quizResultsXpTrack = document.getElementById('quiz-results-xp-track');
    const quizResultsXpLevel = document.querySelector('#quiz-results-xp .xp-level-num');

    const passwordGate = document.getElementById('password-gate');
    const enchantDoorCard = document.getElementById('enchant-door-card');
    const passwordForm = document.getElementById('password-form');
    const secretInput = document.getElementById('secret-password-input');
    const passwordFeedback = document.getElementById('password-feedback');
    const voiceNotesSection = document.getElementById('voice-notes');

    const quizSelections = new Array(QUIZ_DATA.length).fill(null);
    let currentQuizIdx = 0;
    let isTransitioningQuiz = false;

    function initXpTrack(trackEl, filledCount = 0) {
      if (!trackEl) return;
      trackEl.innerHTML = '';
      for (let i = 0; i < 18; i++) {
        const seg = document.createElement('span');
        seg.className = i < filledCount ? 'xp-seg is-filled' : 'xp-seg';
        trackEl.appendChild(seg);
      }
    }
    initXpTrack(quizXpTrack, 0);
    initXpTrack(quizResultsXpTrack, 18);

    function spawnFlyingXpOrbs(fromEl) {
      if (reduceMotion || !fromEl || !quizXpTrack) return;
      const start = fromEl.getBoundingClientRect();
      const target = quizXpTrack.getBoundingClientRect();
      if (!start.width || !target.width) return;
      for (let i = 0; i < 3; i++) {
        const orb = document.createElement('span');
        orb.className = 'xp-flying-orb';
        const sx = start.left + start.width * (0.25 + i * 0.25);
        const sy = start.top + start.height * 0.5;
        const tx = target.left + target.width * (0.3 + i * 0.2) - sx;
        const ty = target.top + target.height * 0.5 - sy;
        orb.style.left = sx + 'px';
        orb.style.top = sy + 'px';
        document.body.appendChild(orb);
        requestAnimationFrame(() => {
          orb.style.transform = `translate(${tx}px, ${ty}px) scale(0.75)`;
          orb.style.opacity = '0.2';
        });
        setTimeout(() => orb.remove(), 540);
      }
    }

    function updateXpProgress(sourceEl) {
      const answeredCount = quizSelections.filter(v => v !== null).length;
      const level = answeredCount * 5;
      const segs = answeredCount * 3;
      if (quizXpLevel) quizXpLevel.textContent = String(level);
      if (quizXpWrap) {
        quizXpWrap.setAttribute('aria-valuenow', String(answeredCount));
        quizXpWrap.setAttribute('aria-label', `${answeredCount} of ${QUIZ_DATA.length} questions answered`);
      }
      if (quizXpTrack) {
        [...quizXpTrack.children].forEach((seg, idx) => {
          seg.classList.toggle('is-filled', idx < segs);
        });
      }
      if (sourceEl) spawnFlyingXpOrbs(sourceEl);
    }

    function createPixelHeartSvg() {
      const svgNS = 'http://www.w3.org/2000/svg';
      const svg = document.createElementNS(svgNS, 'svg');
      svg.setAttribute('viewBox', '0 0 16 14');
      svg.setAttribute('class', 'slot-heart-svg');
      const path = document.createElementNS(svgNS, 'path');
      path.setAttribute('class', 'slot-heart-path');
      path.setAttribute('d', 'M2 2h4v2h4V2h4v4h-2v2h-2v2H8v2H6v-2H4V8H2V6H0V2h2z');
      svg.appendChild(path);
      return svg;
    }

    function renderQuizQuestion() {
      const item = QUIZ_DATA[currentQuizIdx];
      const selected = quizSelections[currentQuizIdx];

      quizProgressText.textContent = `Question ${currentQuizIdx + 1} / ${QUIZ_DATA.length}`;
      quizQuestionText.textContent = item.q;
      quizOptionsEl.innerHTML = '';

      item.options.forEach((optText, optIdx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'enchant-slot';
        if (selected === optText) btn.classList.add('is-selected');
        btn.setAttribute('aria-pressed', selected === optText ? 'true' : 'false');

        const orb = document.createElement('span');
        orb.className = 'xp-orb-badge';
        orb.setAttribute('aria-hidden', 'true');
        orb.textContent = SLOT_RUNES[optIdx] || String(optIdx + 1);

        const label = document.createElement('span');
        label.className = 'enchant-slot-label';
        label.textContent = optText;

        const rightIcons = document.createElement('span');
        rightIcons.className = 'slot-right-icons';
        rightIcons.setAttribute('aria-hidden', 'true');
        rightIcons.appendChild(createPixelHeartSvg());

        const statusMark = document.createElement('span');
        statusMark.className = 'slot-status-mark';
        rightIcons.appendChild(statusMark);

        btn.append(orb, label, rightIcons);
        btn.addEventListener('click', () => {
          const wasUnanswered = quizSelections[currentQuizIdx] === null;
          quizSelections[currentQuizIdx] = optText;
          quizError.textContent = '';
          quizOptionsEl.querySelectorAll('.enchant-slot').forEach(b => {
            const active = b === btn;
            b.classList.toggle('is-selected', active);
            b.setAttribute('aria-pressed', active ? 'true' : 'false');
          });
          quizNextBtn.disabled = false;
          updateXpProgress(wasUnanswered ? btn : null);
        });
        quizOptionsEl.appendChild(btn);
      });

      quizNextBtn.disabled = selected === null;
      quizNextBtn.textContent = currentQuizIdx === QUIZ_DATA.length - 1 ? 'Finish & See Score ✦' : 'Continue →';
      quizError.textContent = '';
    }
    renderQuizQuestion();

    function showQuizResults() {
      let score = 0;
      const wrongItems = [];
      QUIZ_DATA.forEach((item, idx) => {
        if (quizSelections[idx] === item.answer) {
          score += 1;
        } else {
          wrongItems.push({ q: item.q, picked: quizSelections[idx], correct: item.answer });
        }
      });

      quizPlayView.hidden = true;
      quizResults.hidden = false;
      passwordGate.hidden = false;

      if (quizResultsXpLevel && !reduceMotion) {
        quizResultsXpLevel.classList.remove('is-level-up');
        void quizResultsXpLevel.offsetWidth;
        quizResultsXpLevel.classList.add('is-level-up');
      }

      if (!reduceMotion) {
        const r = quizResults.getBoundingClientRect();
        spawnGlobalBurst(r.left + r.width * 0.5, r.top + r.height * 0.35, ['#80FF20', '#E62E49', '#FFB8D6', '#FFD28A'], score === QUIZ_DATA.length ? 36 : 20);
      }

      if (score === QUIZ_DATA.length) {
        quizScoreBanner.className = 'quiz-score-banner is-perfect';
        quizScoreBanner.innerHTML = `<p class="quiz-score-num">Level 30 Complete! ✦ ${score} / ${QUIZ_DATA.length}</p><p class="quiz-score-msg">Perfect Score! You know our story by heart, Linnap! ❤️</p>`;
        quizWrongList.hidden = true;
        quizWrongList.innerHTML = '';
      } else {
        quizScoreBanner.className = 'quiz-score-banner';
        quizScoreBanner.innerHTML = `<p class="quiz-score-num">${score} / ${QUIZ_DATA.length} ✦</p><p class="quiz-score-msg">Still my favourite player two ❤️ Here are the ones you missed:</p>`;
        quizWrongList.hidden = false;
        quizWrongList.innerHTML = '';
        wrongItems.forEach(w => {
          const row = document.createElement('div');
          row.className = 'quiz-wrong-item';
          row.innerHTML = `<p class="quiz-wrong-q"></p><p class="quiz-wrong-picked"></p><p class="quiz-wrong-correct"></p>`;
          row.querySelector('.quiz-wrong-q').textContent = w.q;
          row.querySelector('.quiz-wrong-picked').textContent = `✕ Your answer: ${w.picked}`;
          row.querySelector('.quiz-wrong-correct').textContent = `✓ Correct answer: ${w.correct}`;
          quizWrongList.appendChild(row);
        });
      }
      quizResults.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'nearest' });
    }

    quizNextBtn.addEventListener('click', () => {
      if (isTransitioningQuiz) return;
      if (quizSelections[currentQuizIdx] === null) {
        quizError.textContent = 'Pick an enchanted slot first ✨';
        return;
      }
      if (currentQuizIdx === QUIZ_DATA.length - 1) {
        showQuizResults();
        return;
      }
      if (reduceMotion) {
        currentQuizIdx += 1;
        renderQuizQuestion();
        return;
      }
      isTransitioningQuiz = true;
      enchantStage.classList.add('is-transitioning');
      setTimeout(() => {
        currentQuizIdx += 1;
        renderQuizQuestion();
        enchantStage.classList.remove('is-transitioning');
        isTransitioningQuiz = false;
      }, 210);
    });

    quizRetryBtn.addEventListener('click', () => {
      quizSelections.fill(null);
      currentQuizIdx = 0;
      quizResults.hidden = true;
      quizPlayView.hidden = false;
      updateXpProgress(null);
      renderQuizQuestion();
      document.getElementById('quiz').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
    });

    quizContinueBtn.addEventListener('click', () => {
      passwordGate.hidden = false;
      passwordGate.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
      setTimeout(() => secretInput.focus({ preventScroll: true }), 420);
    });

    // =========================================================
    // 7B. SECRET ENCHANTED PASSWORD GATE
    // =========================================================
    const chestSpriteBtn = document.getElementById('chest-sprite-btn');
    if (chestSpriteBtn) {
      chestSpriteBtn.addEventListener('click', () => {
        if (voiceUnlocked) return;
        if (secretInput.value.trim()) {
          passwordForm.requestSubmit();
        } else {
          secretInput.focus();
        }
      });
    }

    let voiceUnlocked = false;
    passwordForm.addEventListener('submit', e => {
      e.preventDefault();
      if (voiceUnlocked) {
        voiceNotesSection.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
        return;
      }
      const attempt = secretInput.value.trim().toUpperCase();
      if (attempt !== 'I LOVE U') {
        passwordFeedback.classList.remove('is-success');
        passwordFeedback.textContent = "Hmm... that's not the magic word. Try again ❤️";
        enchantDoorCard.classList.remove('is-wrong-shake');
        void enchantDoorCard.offsetWidth;
        enchantDoorCard.classList.add('is-wrong-shake');
        secretInput.focus();
        return;
      }

      voiceUnlocked = true;
      passwordFeedback.classList.add('is-success');
      passwordFeedback.textContent = 'Enchantment unlocked! Opening chest... ❤️';
      enchantDoorCard.classList.add('is-unlocking');
      secretInput.disabled = true;

      if (!reduceMotion) {
        const r = enchantDoorCard.getBoundingClientRect();
        spawnGlobalBurst(r.left + r.width * 0.5, r.top + r.height * 0.35, ['#C084FC', '#FFD28A', '#E62E49', '#FFF5E9'], 36);
      }

      setTimeout(() => {
        voiceNotesSection.hidden = false;
        voiceNotesSection.classList.add('is-unlocked');
        voiceNotesSection.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
      }, reduceMotion ? 0 : 1150);
    });

    // =========================================================
    // 8. VOICE NOTES
    // =========================================================
    const VOICE_NOTES = [
      {
        title: 'Voice Note #1 — Hey Linnap ❤️',
        subtitle: 'From Saami · Recorded just for you',
        src: PRIVATE_MEDIA_BASE + 'love-website/audio/voice-note-new.wav'
      }
    ];

    function formatAudioTime(sec) {
      if (!Number.isFinite(sec) || sec < 0) return '0:00';
      const m = Math.floor(sec / 60);
      const s = Math.floor(sec % 60);
      return `${m}:${String(s).padStart(2, '0')}`;
    }

    const voiceList = document.getElementById('voice-notes-list');
    VOICE_NOTES.forEach(note => {
      const card = document.createElement('div');
      card.className = 'voice-card';

      card.innerHTML = `
        <div class="voice-card-top">
          <div>
            <h3 class="voice-card-title"></h3>
            <p class="voice-card-sub"></p>
          </div>
        </div>
        <div class="voice-controls">
          <button class="voice-play-btn" type="button" aria-pressed="false">▶ Play</button>
          <div class="voice-progress-wrap">
            <input class="voice-seek" type="range" min="0" max="100" value="0" step="0.1" aria-label="Seek voice note">
            <div class="voice-time-row">
              <span class="voice-current">0:00</span>
              <span class="voice-duration">0:00</span>
            </div>
          </div>
        </div>
        <audio class="voice-audio" preload="metadata" controlsList="nodownload"></audio>
      `;

      card.addEventListener('contextmenu', e => e.preventDefault());

      card.querySelector('.voice-card-title').textContent = note.title;
      card.querySelector('.voice-card-sub').textContent = note.subtitle;

      const playBtn = card.querySelector('.voice-play-btn');
      const seek = card.querySelector('.voice-seek');
      const curEl = card.querySelector('.voice-current');
      const durEl = card.querySelector('.voice-duration');
      const audio = card.querySelector('.voice-audio');
      audio.src = note.src;

      function syncDuration() {
        if (Number.isFinite(audio.duration) && audio.duration > 0) {
          durEl.textContent = formatAudioTime(audio.duration);
        }
      }
      audio.addEventListener('loadedmetadata', syncDuration);
      audio.addEventListener('durationchange', syncDuration);
      syncDuration();
      audio.addEventListener('timeupdate', () => {
        curEl.textContent = formatAudioTime(audio.currentTime);
        syncDuration();
        if (Number.isFinite(audio.duration) && audio.duration > 0) {
          seek.value = String((audio.currentTime / audio.duration) * 100);
        }
      });
      audio.addEventListener('pause', () => {
        playBtn.textContent = '▶ Play';
        playBtn.setAttribute('aria-pressed', 'false');
      });
      audio.addEventListener('play', () => {
        playBtn.textContent = '❚❚ Pause';
        playBtn.setAttribute('aria-pressed', 'true');
      });
      audio.addEventListener('ended', () => {
        seek.value = '0';
        curEl.textContent = '0:00';
      });
      audio.addEventListener('error', () => {
        card.querySelector('.voice-card-sub').textContent = `Missing audio file: ${note.src}`;
      });

      playBtn.addEventListener('click', () => {
        if (audio.paused) {
          if (!heroAudio.paused) {
            heroAudio.pause();
            vinylDisc.classList.remove('is-spinning');
            audioToggle.textContent = 'Play';
            audioToggle.setAttribute('aria-pressed', 'false');
          }
          document.querySelectorAll('.voice-audio').forEach(a => {
            if (a !== audio && !a.paused) a.pause();
          });
          audio.play().catch(() => {});
        } else {
          audio.pause();
        }
      });

      seek.addEventListener('input', () => {
        if (audio.duration > 0) {
          audio.currentTime = (Number(seek.value) / 100) * audio.duration;
        }
      });

      voiceList.appendChild(card);
    });

    // Heart Cursor Trail & Click Burst (fine pointer only, off on touch & reduced motion)
    const finePointerMQ = window.matchMedia('(pointer: fine)');
    let activeTrailCount = 0;
    let lastTrailTime = 0;

    document.addEventListener('pointermove', e => {
      if (reduceMotion || !finePointerMQ.matches || e.pointerType === 'touch') return;
      const now = performance.now();
      if (now - lastTrailTime < 48 || activeTrailCount >= 20) return;
      lastTrailTime = now;
      activeTrailCount += 1;

      const el = document.createElement('span');
      el.className = 'cursor-trail-item';
      const isHeart = activeTrailCount % 2 === 1;
      el.textContent = isHeart ? '♥' : '✦';
      el.style.color = isHeart ? '#FF4D73' : '#FFD28A';
      el.style.left = e.clientX + 'px';
      el.style.top = e.clientY + 'px';
      document.body.appendChild(el);
      setTimeout(() => {
        el.remove();
        activeTrailCount = Math.max(0, activeTrailCount - 1);
      }, 600);
    }, { passive: true });

    document.addEventListener('pointerdown', e => {
      if (reduceMotion || !finePointerMQ.matches || e.pointerType === 'touch') return;
      for (let i = 0; i < 6; i++) {
        const angle = (Math.PI * 2 * i) / 6 + (Math.random() * 0.4 - 0.2);
        const dist = 20 + Math.random() * 18;
        const h = document.createElement('span');
        h.className = 'cursor-burst-heart';
        h.textContent = '♥';
        h.style.left = e.clientX + 'px';
        h.style.top = e.clientY + 'px';
        h.style.setProperty('--bx', (Math.cos(angle) * dist).toFixed(1) + 'px');
        h.style.setProperty('--by', (Math.sin(angle) * dist - 8).toFixed(1) + 'px');
        document.body.appendChild(h);
        setTimeout(() => h.remove(), 610);
      }
    }, { passive: true });

    // GSAP + ScrollTrigger reveals
    if (window.gsap && window.ScrollTrigger && !reduceMotion) {
      gsap.registerPlugin(ScrollTrigger);
      gsap.utils.toArray('.lectern-row').forEach(row => {
        gsap.from(row, { opacity: 0, y: 36, duration: 0.7, ease: 'power2.out', scrollTrigger: { trigger: row, start: 'top 82%', once: true } });
      });
      gsap.from('.ore-block', { opacity: 0, y: 30, stagger: 0.12, duration: 0.65, ease: 'power2.out', scrollTrigger: { trigger: '#mine-memory', start: 'top 80%', once: true } });
    }
  }
})();
