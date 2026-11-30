export interface FractionFigure { parts: number; shaded: number; label?: string | Record<'es' | 'en', string> }
export interface ReviewedFractionPartsDescriptor {
  kind: 'fraction-parts';
  shape: 'circle' | 'bar';
  figures: FractionFigure[];
}

/** Literal parts and shaded parts, checked against both localized bank SVGs. */
export const reviewedFractionPartsByGrade: Record<string, Record<string, ReviewedFractionPartsDescriptor>> = {
  "3_basico": {
    "cmuli7is100pp6krh8k51jbw9": {
      "kind": "fraction-parts",
      "shape": "circle",
      "figures": [
        {
          "parts": 4,
          "shaded": 1
        }
      ]
    },
    "cmuli7isg00q46krhb23ijzah": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 4,
          "shaded": 3
        }
      ]
    },
    "cmuli7isk00q96krh17rqb6ci": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 3,
          "shaded": 2
        }
      ]
    },
    "cmuli7ist00qj6krhr1419an5": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 3,
          "shaded": 2,
          "label": "Marta"
        },
        {
          "parts": 3,
          "shaded": 1,
          "label": "Luis"
        }
      ]
    },
    "cmulu2wkb03vk4crh4pgj6xpt": {
      "kind": "fraction-parts",
      "shape": "circle",
      "figures": [
        {
          "parts": 4,
          "shaded": 1
        }
      ]
    },
    "cmulu2wkg03vp4crhd0958o3d": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 4,
          "shaded": 3
        }
      ]
    },
    "cmulu2wkk03vu4crhtgcgz1pz": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 3,
          "shaded": 2
        }
      ]
    },
    "cmulu2wli03wt4crhaxj2y9gt": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 4,
          "shaded": 3
        }
      ]
    },
    "cmulu2wlm03wy4crhb13rkpid": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 3,
          "shaded": 2
        }
      ]
    },
    "cmulu2wlr03x34crhhivpvzpt": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 3,
          "shaded": 2,
          "label": "Marta"
        },
        {
          "parts": 3,
          "shaded": 1,
          "label": "Luis"
        }
      ]
    },
    "cmulu2wm503xi4crh92cf4ck9": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 4,
          "shaded": 3
        }
      ]
    },
    "cmulu2wmf03xs4crhfea3e47r": {
      "kind": "fraction-parts",
      "shape": "circle",
      "figures": [
        {
          "parts": 4,
          "shaded": 1
        }
      ]
    },
    "cmulu2wmo03y24crhjsb51fve": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 4,
          "shaded": 3
        }
      ]
    },
    "cmulu2wmt03y74crh45agw2ho": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 3,
          "shaded": 2
        }
      ]
    },
    "cmulu2wmx03yc4crhaz9nut0m": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 3,
          "shaded": 2,
          "label": "Marta"
        },
        {
          "parts": 3,
          "shaded": 1,
          "label": "Luis"
        }
      ]
    },
    "cmulu2wng03yw4crhtgj2ty2v": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 4,
          "shaded": 3
        }
      ]
    },
    "cmulu2wnk03z14crhgeh910n2": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 3,
          "shaded": 2
        }
      ]
    },
    "cmulu2wnp03z64crhgw1uui5b": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 3,
          "shaded": 2,
          "label": "Marta"
        },
        {
          "parts": 3,
          "shaded": 1,
          "label": "Luis"
        }
      ]
    },
    "cmulu2wo503zq4crhx8fhese4": {
      "kind": "fraction-parts",
      "shape": "circle",
      "figures": [
        {
          "parts": 4,
          "shaded": 3
        }
      ]
    },
    "cmulu2woa03zv4crh5alzzhnj": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 3,
          "shaded": 2
        }
      ]
    },
    "cmulu2wof04004crhhgs81usk": {
      "kind": "fraction-parts",
      "shape": "circle",
      "figures": [
        {
          "parts": 3,
          "shaded": 2,
          "label": "Marta"
        },
        {
          "parts": 3,
          "shaded": 1,
          "label": "Luis"
        }
      ]
    },
    "cmulu2wp5040u4crhcqz9x4eo": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 4,
          "shaded": 3
        }
      ]
    },
    "cmulu2wp9040z4crh84shmq9d": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 3,
          "shaded": 2
        }
      ]
    },
    "cmulu2wpf04144crhozj6o79w": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 3,
          "shaded": 2,
          "label": "Marta"
        },
        {
          "parts": 3,
          "shaded": 1,
          "label": "Luis"
        }
      ]
    },
    "cmulu2wps041j4crhbt2yycs8": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 4,
          "shaded": 3
        }
      ]
    },
    "cmulu2wpw041o4crhcgh2dq59": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 3,
          "shaded": 2
        }
      ]
    },
    "cmuli7isb00pz6krh3wvwmc2h": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 4,
          "shaded": 3,
          "label": {
            "es": "3/4",
            "en": "3/4"
          }
        }
      ]
    },
    "cmulu2woo040a4crha5abnoe9": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 3,
          "shaded": 2
        }
      ]
    }
  },
  "5_basico": {
    "cmuli7jbu01ae6krhcd5crh10": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 8,
          "shaded": 3
        }
      ]
    },
    "cmulu2yr6060x4crhjgamlb9e": {
      "kind": "fraction-parts",
      "shape": "circle",
      "figures": [
        {
          "parts": 8,
          "shaded": 3
        }
      ]
    },
    "cmulu2ysv062v4crh5p5whalg": {
      "kind": "fraction-parts",
      "shape": "circle",
      "figures": [
        {
          "parts": 8,
          "shaded": 3
        }
      ]
    },
    "cmuli7jbj01a46krh1fhdakwj": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 2,
          "shaded": 1,
          "label": {
            "es": "1/2",
            "en": "1/2"
          }
        }
      ]
    },
    "cmuli7jbm01a96krhwkanmaql": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 4,
          "shaded": 3,
          "label": {
            "es": "3/4",
            "en": "3/4"
          }
        }
      ]
    },
    "cmuli7jc201aj6krhso1rzfyt": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 8,
          "shaded": 3,
          "label": {
            "es": "3/8",
            "en": "3/8"
          }
        },
        {
          "parts": 5,
          "shaded": 3,
          "label": {
            "es": "3/5",
            "en": "3/5"
          }
        }
      ]
    },
    "cmuli7jc601ao6krhpchwmfpk": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 5,
          "shaded": 2,
          "label": {
            "es": "2/5",
            "en": "2/5"
          }
        }
      ]
    },
    "cmuli7jcn01ay6krhbr7oz8t9": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 6,
          "shaded": 5,
          "label": {
            "es": "5/6",
            "en": "5/6"
          }
        },
        {
          "parts": 4,
          "shaded": 3,
          "label": {
            "es": "3/4",
            "en": "3/4"
          }
        }
      ]
    },
    "cmuli7jcq01b36krhw8l1p34m": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 3,
          "shaded": 2,
          "label": {
            "es": "2/3",
            "en": "2/3"
          }
        },
        {
          "parts": 6,
          "shaded": 1,
          "label": {
            "es": "1/6",
            "en": "1/6"
          }
        },
        {
          "parts": 12,
          "shaded": 5,
          "label": {
            "es": "5/12",
            "en": "5/12"
          }
        }
      ]
    },
    "cmulu2ys1061w4crhl695ci1f": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 6,
          "shaded": 5,
          "label": {
            "es": "5/6",
            "en": "5/6"
          }
        },
        {
          "parts": 4,
          "shaded": 3,
          "label": {
            "es": "3/4",
            "en": "3/4"
          }
        }
      ]
    },
    "cmulu2ysm062l4crh2brmmqv0": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 3,
          "shaded": 2,
          "label": {
            "es": "2/3",
            "en": "2/3"
          }
        },
        {
          "parts": 6,
          "shaded": 4,
          "label": {
            "es": "4/6",
            "en": "4/6"
          }
        }
      ]
    },
    "cmulu2yud064j4crhohb4zosu": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 3,
          "shaded": 2,
          "label": {
            "es": "2/3",
            "en": "2/3"
          }
        },
        {
          "parts": 6,
          "shaded": 4,
          "label": {
            "es": "4/6",
            "en": "4/6"
          }
        }
      ]
    },
    "cmulu2ys906264crhzflgs0qd": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 8,
          "shaded": 3
        }
      ]
    },
    "cmuli7jcz01bd6krhj0otefjp": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 12,
          "shaded": 9
        }
      ]
    },
    "cmulu2yrr061m4crh77q5wt6r": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 12,
          "shaded": 9
        }
      ]
    },
    "cmulu2ysh062g4crh2c78mlr6": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 12,
          "shaded": 9
        }
      ]
    },
    "cmulu2ysq062q4crhljy561uf": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 12,
          "shaded": 9
        }
      ]
    },
    "cmulu2ytl063p4crhvxffnkhy": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 12,
          "shaded": 9
        }
      ]
    },
    "cmulu2ytu063z4crhrmfadnwy": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 12,
          "shaded": 9
        }
      ]
    },
    "cmuli7jd401bi6krhut58y5hl": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 3,
          "shaded": 2,
          "label": "Luisa"
        },
        {
          "parts": 6,
          "shaded": 4,
          "label": "Mateo"
        }
      ]
    },
    "cmulu2yta063a4crhpgje0uds": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 3,
          "shaded": 2,
          "label": "Luisa"
        },
        {
          "parts": 6,
          "shaded": 4,
          "label": "Mateo"
        }
      ]
    },
    "cmulu2yu106444crh0k5gihiv": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 3,
          "shaded": 2,
          "label": "Luisa"
        },
        {
          "parts": 6,
          "shaded": 4,
          "label": "Mateo"
        }
      ]
    },
    "cmuli7jcv01b86krh5nnstnr8": {
      "kind": "fraction-parts",
      "shape": "circle",
      "figures": [
        {
          "parts": 8,
          "shaded": 3,
          "label": "Ana"
        },
        {
          "parts": 2,
          "shaded": 1,
          "label": "Beto"
        }
      ]
    },
    "cmulu2yra06124crhf6hr9tyz": {
      "kind": "fraction-parts",
      "shape": "circle",
      "figures": [
        {
          "parts": 8,
          "shaded": 3,
          "label": "Ana"
        },
        {
          "parts": 2,
          "shaded": 1,
          "label": "Beto"
        }
      ]
    },
    "cmulu2yt106304crhy3gbqv5z": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 8,
          "shaded": 3,
          "label": "Ana"
        },
        {
          "parts": 2,
          "shaded": 1,
          "label": "Beto"
        }
      ]
    }
  },
  "4_basico": {
    "cmuli7j3201116krh0izz2nky": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 2,
          "shaded": 1,
          "label": {
            "es": "1/2",
            "en": "1/2"
          }
        },
        {
          "parts": 8,
          "shaded": 1,
          "label": {
            "es": "1/8",
            "en": "1/8"
          }
        },
        {
          "parts": 4,
          "shaded": 1,
          "label": {
            "es": "1/4",
            "en": "1/4"
          }
        }
      ]
    },
    "cmuli7j39011b6krhz937ihxf": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 2,
          "shaded": 1,
          "label": {
            "es": "1/2",
            "en": "1/2"
          }
        }
      ]
    },
    "cmuli7j2m010m6krhl5nhaw0u": {
      "kind": "fraction-parts",
      "shape": "circle",
      "figures": [
        {
          "parts": 8,
          "shaded": 3
        }
      ]
    },
    "cmulu2xsp053g4crh1giclebz": {
      "kind": "fraction-parts",
      "shape": "circle",
      "figures": [
        {
          "parts": 8,
          "shaded": 3
        }
      ]
    },
    "cmuli7j3o011q6krh86szkaem": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 6,
          "shaded": 2,
          "label": "Ana"
        },
        {
          "parts": 6,
          "shaded": 3,
          "label": "Pedro"
        }
      ]
    },
    "cmulu2xt705404crhzp2cy4nc": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 6,
          "shaded": 2,
          "label": "Ana"
        },
        {
          "parts": 6,
          "shaded": 3,
          "label": "Pedro"
        }
      ]
    },
    "cmulu2xvj056n4crhqbzpxmq2": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 6,
          "shaded": 2,
          "label": "Ana"
        },
        {
          "parts": 6,
          "shaded": 3,
          "label": "Pedro"
        }
      ]
    },
    "cmulu2xv605684crhknnilf5g": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 8,
          "shaded": 3
        }
      ]
    }
  },
  "6_basico": {
    "cmuli7jl001jg6krh5kegrq6k": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 2,
          "shaded": 1,
          "label": {
            "es": "1/2",
            "en": "1/2"
          }
        }
      ]
    },
    "cmuli7jl801jq6krhhr9qurrc": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 5,
          "shaded": 3,
          "label": {
            "es": "3/5",
            "en": "3/5"
          }
        }
      ]
    },
    "cmuli7jm601kq6krhxzi4wmsf": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 8,
          "shaded": 3,
          "label": {
            "es": "3/8",
            "en": "3/8"
          }
        },
        {
          "parts": 8,
          "shaded": 2,
          "label": {
            "es": "2/8",
            "en": "2/8"
          }
        }
      ]
    },
    "cmuli7jmb01kv6krh2m1dqy06": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 9,
          "shaded": 7,
          "label": {
            "es": "7/9",
            "en": "7/9"
          }
        },
        {
          "parts": 9,
          "shaded": 2,
          "label": {
            "es": "2/9",
            "en": "2/9"
          }
        }
      ]
    },
    "cmuli7jmf01l06krh0wpfrljf": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 4,
          "shaded": 1,
          "label": {
            "es": "1/4",
            "en": "1/4"
          }
        },
        {
          "parts": 4,
          "shaded": 2,
          "label": {
            "es": "2/4",
            "en": "2/4"
          }
        }
      ]
    },
    "cmuli7jml01l56krh0upwgnss": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 2,
          "shaded": 1,
          "label": {
            "es": "1/2",
            "en": "1/2"
          }
        },
        {
          "parts": 4,
          "shaded": 1,
          "label": {
            "es": "1/4",
            "en": "1/4"
          }
        }
      ]
    },
    "cmuli7jmp01la6krhtssgy07l": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 3,
          "shaded": 2,
          "label": {
            "es": "2/3",
            "en": "2/3"
          }
        },
        {
          "parts": 6,
          "shaded": 1,
          "label": {
            "es": "1/6",
            "en": "1/6"
          }
        }
      ]
    },
    "cmuli7jmu01lf6krhw5z9qmq7": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 6,
          "shaded": 5,
          "label": {
            "es": "5/6",
            "en": "5/6"
          }
        },
        {
          "parts": 3,
          "shaded": 1,
          "label": {
            "es": "1/3",
            "en": "1/3"
          }
        }
      ]
    },
    "cmuli7jn801lu6krhkcd21jp3": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 10,
          "shaded": 9,
          "label": {
            "es": "9/10",
            "en": "9/10"
          }
        },
        {
          "parts": 2,
          "shaded": 1,
          "label": {
            "es": "1/2",
            "en": "1/2"
          }
        }
      ]
    },
    "cmulu2zmn06wg4crhyg2g6vsl": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 5,
          "shaded": 3,
          "label": {
            "es": "3/5",
            "en": "3/5"
          }
        }
      ]
    },
    "cmulu2zs8071v4crhopaq1ebo": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 4,
          "shaded": 1,
          "label": {
            "es": "1/4",
            "en": "1/4"
          }
        },
        {
          "parts": 4,
          "shaded": 2,
          "label": {
            "es": "2/4",
            "en": "2/4"
          }
        }
      ]
    },
    "cmulu2zsm072a4crhz7sczsab": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 10,
          "shaded": 9,
          "label": {
            "es": "9/10",
            "en": "9/10"
          }
        },
        {
          "parts": 2,
          "shaded": 1,
          "label": {
            "es": "1/2",
            "en": "1/2"
          }
        }
      ]
    },
    "cmulu2zsv072k4crhqzu74dnq": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 4,
          "shaded": 1,
          "label": {
            "es": "1/4",
            "en": "1/4"
          }
        },
        {
          "parts": 4,
          "shaded": 2,
          "label": {
            "es": "2/4",
            "en": "2/4"
          }
        }
      ]
    },
    "cmulu2zsy072p4crhgzxsyhz0": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 4,
          "shaded": 1,
          "label": {
            "es": "1/4",
            "en": "1/4"
          }
        },
        {
          "parts": 3,
          "shaded": 1,
          "label": {
            "es": "1/3",
            "en": "1/3"
          }
        }
      ]
    },
    "cmulu2zt5072u4crh53bt53mg": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 10,
          "shaded": 9,
          "label": {
            "es": "9/10",
            "en": "9/10"
          }
        },
        {
          "parts": 2,
          "shaded": 1,
          "label": {
            "es": "1/2",
            "en": "1/2"
          }
        }
      ]
    },
    "cmulu2zte07344crhqlzcqhzg": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 4,
          "shaded": 1,
          "label": {
            "es": "1/4",
            "en": "1/4"
          }
        },
        {
          "parts": 3,
          "shaded": 1,
          "label": {
            "es": "1/3",
            "en": "1/3"
          }
        }
      ]
    },
    "cmulu2zth07394crhw6g9z7m1": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 4,
          "shaded": 1,
          "label": {
            "es": "1/4",
            "en": "1/4"
          }
        },
        {
          "parts": 4,
          "shaded": 2,
          "label": {
            "es": "2/4",
            "en": "2/4"
          }
        }
      ]
    },
    "cmulu2ztm073e4crhkt3mkfc9": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 4,
          "shaded": 1,
          "label": {
            "es": "1/4",
            "en": "1/4"
          }
        },
        {
          "parts": 3,
          "shaded": 1,
          "label": {
            "es": "1/3",
            "en": "1/3"
          }
        }
      ]
    },
    "cmulu2ztq073j4crhvtb16q1u": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 10,
          "shaded": 9,
          "label": {
            "es": "9/10",
            "en": "9/10"
          }
        },
        {
          "parts": 2,
          "shaded": 1,
          "label": {
            "es": "1/2",
            "en": "1/2"
          }
        }
      ]
    },
    "cmulu2ztv073o4crh5dz9nmvv": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 4,
          "shaded": 1,
          "label": {
            "es": "1/4",
            "en": "1/4"
          }
        },
        {
          "parts": 4,
          "shaded": 2,
          "label": {
            "es": "2/4",
            "en": "2/4"
          }
        }
      ]
    },
    "cmulu2ztz073t4crh9xd2i94k": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 4,
          "shaded": 1,
          "label": {
            "es": "1/4",
            "en": "1/4"
          }
        },
        {
          "parts": 3,
          "shaded": 1,
          "label": {
            "es": "1/3",
            "en": "1/3"
          }
        }
      ]
    },
    "cmulu2zu5073y4crhndo1uali": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 10,
          "shaded": 9,
          "label": {
            "es": "9/10",
            "en": "9/10"
          }
        },
        {
          "parts": 2,
          "shaded": 1,
          "label": {
            "es": "1/2",
            "en": "1/2"
          }
        }
      ]
    },
    "cmulu2zuh074d4crhc0qpk19x": {
      "kind": "fraction-parts",
      "shape": "circle",
      "figures": [
        {
          "parts": 8,
          "shaded": 3,
          "label": {
            "es": "3/8",
            "en": "3/8"
          }
        },
        {
          "parts": 8,
          "shaded": 2,
          "label": {
            "es": "2/8",
            "en": "2/8"
          }
        }
      ]
    },
    "cmulu2zul074i4crhom41mrjl": {
      "kind": "fraction-parts",
      "shape": "circle",
      "figures": [
        {
          "parts": 9,
          "shaded": 7,
          "label": {
            "es": "7/9",
            "en": "7/9"
          }
        },
        {
          "parts": 9,
          "shaded": 2,
          "label": {
            "es": "2/9",
            "en": "2/9"
          }
        }
      ]
    },
    "cmulu2zuq074n4crhbr05swkq": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 4,
          "shaded": 1,
          "label": {
            "es": "1/4",
            "en": "1/4"
          }
        },
        {
          "parts": 4,
          "shaded": 2,
          "label": {
            "es": "2/4",
            "en": "2/4"
          }
        }
      ]
    },
    "cmulu2zuu074s4crha31jvqps": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 2,
          "shaded": 1,
          "label": {
            "es": "1/2",
            "en": "1/2"
          }
        },
        {
          "parts": 4,
          "shaded": 1,
          "label": {
            "es": "1/4",
            "en": "1/4"
          }
        }
      ]
    },
    "cmulu2zuy074x4crhqrj18l51": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 3,
          "shaded": 2,
          "label": {
            "es": "2/3",
            "en": "2/3"
          }
        },
        {
          "parts": 6,
          "shaded": 1,
          "label": {
            "es": "1/6",
            "en": "1/6"
          }
        }
      ]
    },
    "cmulu2zv407524crhoxpjzgnn": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 6,
          "shaded": 5,
          "label": {
            "es": "5/6",
            "en": "5/6"
          }
        },
        {
          "parts": 3,
          "shaded": 1,
          "label": {
            "es": "1/3",
            "en": "1/3"
          }
        }
      ]
    },
    "cmulu2zvg075h4crhr3taz8w9": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 10,
          "shaded": 9,
          "label": {
            "es": "9/10",
            "en": "9/10"
          }
        },
        {
          "parts": 2,
          "shaded": 1,
          "label": {
            "es": "1/2",
            "en": "1/2"
          }
        }
      ]
    },
    "cmulu2zvl075m4crh3emwzxga": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 8,
          "shaded": 3,
          "label": {
            "es": "3/8",
            "en": "3/8"
          }
        },
        {
          "parts": 8,
          "shaded": 2,
          "label": {
            "es": "2/8",
            "en": "2/8"
          }
        }
      ]
    },
    "cmulu2zvp075r4crh6a2urtzw": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 4,
          "shaded": 1,
          "label": {
            "es": "1/4",
            "en": "1/4"
          }
        },
        {
          "parts": 4,
          "shaded": 2,
          "label": {
            "es": "2/4",
            "en": "2/4"
          }
        }
      ]
    },
    "cmulu2zvu075w4crhpkn9c0e5": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 2,
          "shaded": 1,
          "label": {
            "es": "1/2",
            "en": "1/2"
          }
        },
        {
          "parts": 4,
          "shaded": 1,
          "label": {
            "es": "1/4",
            "en": "1/4"
          }
        }
      ]
    },
    "cmulu2zvy07614crh9lgz0t4m": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 3,
          "shaded": 2,
          "label": {
            "es": "2/3",
            "en": "2/3"
          }
        },
        {
          "parts": 6,
          "shaded": 1,
          "label": {
            "es": "1/6",
            "en": "1/6"
          }
        }
      ]
    },
    "cmulu2zw407664crheei1pshf": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 6,
          "shaded": 5,
          "label": {
            "es": "5/6",
            "en": "5/6"
          }
        },
        {
          "parts": 3,
          "shaded": 1,
          "label": {
            "es": "1/3",
            "en": "1/3"
          }
        }
      ]
    },
    "cmulu2zwd076g4crhcg4rrlfw": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 4,
          "shaded": 1,
          "label": {
            "es": "1/4",
            "en": "1/4"
          }
        },
        {
          "parts": 3,
          "shaded": 1,
          "label": {
            "es": "1/3",
            "en": "1/3"
          }
        }
      ]
    },
    "cmulu2zwh076l4crhpal46huk": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 10,
          "shaded": 9,
          "label": {
            "es": "9/10",
            "en": "9/10"
          }
        },
        {
          "parts": 2,
          "shaded": 1,
          "label": {
            "es": "1/2",
            "en": "1/2"
          }
        }
      ]
    },
    "cmulu2zwr076v4crhztrfc0vz": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 4,
          "shaded": 1,
          "label": {
            "es": "1/4",
            "en": "1/4"
          }
        },
        {
          "parts": 4,
          "shaded": 2,
          "label": {
            "es": "2/4",
            "en": "2/4"
          }
        }
      ]
    },
    "cmulu2zwu07704crhc3csc53k": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 10,
          "shaded": 9,
          "label": {
            "es": "9/10",
            "en": "9/10"
          }
        },
        {
          "parts": 2,
          "shaded": 1,
          "label": {
            "es": "1/2",
            "en": "1/2"
          }
        }
      ]
    },
    "cmulu2zx5077a4crhaynz29i2": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 4,
          "shaded": 1,
          "label": {
            "es": "1/4",
            "en": "1/4"
          }
        },
        {
          "parts": 4,
          "shaded": 2,
          "label": {
            "es": "2/4",
            "en": "2/4"
          }
        }
      ]
    },
    "cmulu2zxe077k4crhex636s4f": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 10,
          "shaded": 9,
          "label": {
            "es": "9/10",
            "en": "9/10"
          }
        },
        {
          "parts": 2,
          "shaded": 1,
          "label": {
            "es": "1/2",
            "en": "1/2"
          }
        }
      ]
    },
    "cmuli7jn201lp6krhcrh6eomm": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 4,
          "shaded": 1,
          "label": "Ana"
        },
        {
          "parts": 3,
          "shaded": 1,
          "label": "Beto"
        }
      ]
    },
    "cmulu2zsh07254crhm99e0t9y": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 4,
          "shaded": 1,
          "label": "Ana"
        },
        {
          "parts": 3,
          "shaded": 1,
          "label": "Beto"
        }
      ]
    },
    "cmulu2zvc075c4crhlaaszzkx": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 4,
          "shaded": 1,
          "label": "Ana"
        },
        {
          "parts": 3,
          "shaded": 1,
          "label": "Beto"
        }
      ]
    },
    "cmulu2zxa077f4crhugcgmdxu": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 4,
          "shaded": 1,
          "label": "Ana"
        },
        {
          "parts": 3,
          "shaded": 1,
          "label": "Beto"
        }
      ]
    },
    "cmuli7jmy01lk6krhu2rxrmtw": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 2,
          "shaded": 2
        },
        {
          "parts": 2,
          "shaded": 1,
          "label": "1 1/2"
        },
        {
          "parts": 4,
          "shaded": 4
        },
        {
          "parts": 4,
          "shaded": 4
        },
        {
          "parts": 4,
          "shaded": 1,
          "label": "2 1/4"
        }
      ]
    },
    "cmulu2zsc07204crhxn9gfwl7": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 2,
          "shaded": 2
        },
        {
          "parts": 2,
          "shaded": 1,
          "label": "1 1/2"
        },
        {
          "parts": 4,
          "shaded": 4
        },
        {
          "parts": 4,
          "shaded": 4
        },
        {
          "parts": 4,
          "shaded": 1,
          "label": "2 1/4"
        }
      ]
    },
    "cmulu2zv807574crhwl5aqygt": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 2,
          "shaded": 2
        },
        {
          "parts": 2,
          "shaded": 1,
          "label": "1 1/2"
        },
        {
          "parts": 4,
          "shaded": 4
        },
        {
          "parts": 4,
          "shaded": 4
        },
        {
          "parts": 4,
          "shaded": 1,
          "label": "2 1/4"
        }
      ]
    },
    "cmulu2zw8076b4crhd2zq2b21": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 2,
          "shaded": 2
        },
        {
          "parts": 2,
          "shaded": 1,
          "label": "1 1/2"
        },
        {
          "parts": 4,
          "shaded": 4
        },
        {
          "parts": 4,
          "shaded": 4
        },
        {
          "parts": 4,
          "shaded": 1,
          "label": "2 1/4"
        }
      ]
    },
    "cmuli7jnb01lz6krhbvkav95b": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 2,
          "shaded": 2
        },
        {
          "parts": 2,
          "shaded": 1,
          "label": "1 1/2"
        },
        {
          "parts": 4,
          "shaded": 4
        },
        {
          "parts": 4,
          "shaded": 4
        },
        {
          "parts": 4,
          "shaded": 3,
          "label": "2 3/4"
        }
      ]
    },
    "cmulu2zsr072f4crhke7y2h72": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 2,
          "shaded": 2
        },
        {
          "parts": 2,
          "shaded": 1,
          "label": "1 1/2"
        },
        {
          "parts": 4,
          "shaded": 4
        },
        {
          "parts": 4,
          "shaded": 4
        },
        {
          "parts": 4,
          "shaded": 3,
          "label": "2 3/4"
        }
      ]
    },
    "cmulu2zt9072z4crh6j9unqdc": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 2,
          "shaded": 2
        },
        {
          "parts": 2,
          "shaded": 1,
          "label": "1 1/2"
        },
        {
          "parts": 4,
          "shaded": 4
        },
        {
          "parts": 4,
          "shaded": 4
        },
        {
          "parts": 4,
          "shaded": 3,
          "label": "2 3/4"
        }
      ]
    },
    "cmulu2zu907434crhmqfqb8js": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 2,
          "shaded": 2
        },
        {
          "parts": 2,
          "shaded": 1,
          "label": "1 1/2"
        },
        {
          "parts": 4,
          "shaded": 4
        },
        {
          "parts": 4,
          "shaded": 4
        },
        {
          "parts": 4,
          "shaded": 3,
          "label": "2 3/4"
        }
      ]
    },
    "cmulu2zuc07484crhxfppgkjb": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 2,
          "shaded": 2
        },
        {
          "parts": 2,
          "shaded": 1,
          "label": "1 1/2"
        },
        {
          "parts": 4,
          "shaded": 4
        },
        {
          "parts": 4,
          "shaded": 4
        },
        {
          "parts": 4,
          "shaded": 3,
          "label": "2 3/4"
        }
      ]
    },
    "cmulu2zwl076q4crhxs5yl6ml": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 2,
          "shaded": 2
        },
        {
          "parts": 2,
          "shaded": 1,
          "label": "1 1/2"
        },
        {
          "parts": 4,
          "shaded": 4
        },
        {
          "parts": 4,
          "shaded": 4
        },
        {
          "parts": 4,
          "shaded": 3,
          "label": "2 3/4"
        }
      ]
    },
    "cmulu2zwz07754crhpboawhc0": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 2,
          "shaded": 2
        },
        {
          "parts": 2,
          "shaded": 1,
          "label": "1 1/2"
        },
        {
          "parts": 4,
          "shaded": 4
        },
        {
          "parts": 4,
          "shaded": 4
        },
        {
          "parts": 4,
          "shaded": 3,
          "label": "2 3/4"
        }
      ]
    },
    "cmulu2zxj077p4crhebnpznx3": {
      "kind": "fraction-parts",
      "shape": "bar",
      "figures": [
        {
          "parts": 2,
          "shaded": 2
        },
        {
          "parts": 2,
          "shaded": 1,
          "label": "1 1/2"
        },
        {
          "parts": 4,
          "shaded": 4
        },
        {
          "parts": 4,
          "shaded": 4
        },
        {
          "parts": 4,
          "shaded": 3,
          "label": "2 3/4"
        }
      ]
    }
  }
};

export function isValidFractionFigure(f: FractionFigure): boolean {
  return Number.isInteger(f.parts) && Number.isInteger(f.shaded) && f.parts >= 2 && f.parts <= 12 && f.shaded >= 0 && f.shaded <= f.parts;
}

export function reviewedFractionParts(src: Record<'es' | 'en', string>): ReviewedFractionPartsDescriptor | null {
  for (const [grade, registry] of Object.entries(reviewedFractionPartsByGrade)) {
    for (const [id, d] of Object.entries(registry)) {
      if ((['es', 'en'] as const).every(lang => src[lang] === `/banco-imagenes/${grade}/${lang}/${id}.svg`)) {
        return d.figures.every(isValidFractionFigure) ? d : null;
      }
    }
  }
  return null;
}
