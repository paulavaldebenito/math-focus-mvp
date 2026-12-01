import type { ExercisePublic } from '../api/types.js';
import { reviewedFractionStories } from './reviewedFractionStories.js';

/** Reviewed localized image paths must match together before replacing bank artwork. */
const sources: Record<string, { es: string; en: string }> = {
  cmuli7i11001y6krhb1rsadzb: { es: '/exercise-images/1b__cmuli7i11001y6krhb1rsadzb__part_whole.png', en: '/exercise-images/1b__cmuli7i11001y6krhb1rsadzb__part_whole.png' },
  cmuli7i1p002d6krh2i9efpmc: { es: '/exercise-images/1b__cmuli7i1p002d6krh2i9efpmc__part_whole.png', en: '/exercise-images/1b__cmuli7i1p002d6krh2i9efpmc__part_whole.png' },
  cmulu2tnq011t4crhw6nw2fra: { es: '/exercise-images/1b__cmulu2tnq011t4crhw6nw2fra__part_whole.png', en: '/exercise-images/1b__cmulu2tnq011t4crhw6nw2fra__part_whole.png' },
  cmulu2tqb014q4crhm0yd2l9k: { es: '/exercise-images/1b__cmulu2tqb014q4crhm0yd2l9k__part_whole.png', en: '/exercise-images/1b__cmulu2tqb014q4crhm0yd2l9k__part_whole.png' },
  "cmuli7icb009l6krh4g20qoz0": {
    "en": "/exercise-images/2b__cmuli7icb009l6krh4g20qoz0__place_value.png",
    "es": "/exercise-images/2b__cmuli7icb009l6krh4g20qoz0__place_value.png"
  },
  "cmuli7icg009q6krhw4m5wvry": {
    "en": "/exercise-images/2b__cmuli7icg009q6krhw4m5wvry__place_value.png",
    "es": "/exercise-images/2b__cmuli7icg009q6krhw4m5wvry__place_value.png"
  },
  "cmuli7icl009v6krhsb9pmlg8": {
    "en": "/exercise-images/2b__cmuli7icl009v6krhsb9pmlg8__place_value.png",
    "es": "/exercise-images/2b__cmuli7icl009v6krhsb9pmlg8__place_value.png"
  },
  "cmuli7icp00a06krhqh5mn4tk": {
    "en": "/exercise-images/2b__cmuli7icp00a06krhqh5mn4tk__components.png",
    "es": "/exercise-images/2b__cmuli7icp00a06krhqh5mn4tk__components.png"
  },
  "cmuli7icu00a56krh76k0uoy3": {
    "en": "/exercise-images/2b__cmuli7icu00a56krh76k0uoy3__components.png",
    "es": "/exercise-images/2b__cmuli7icu00a56krh76k0uoy3__components.png"
  },
  "cmuli7id100af6krhhu8pqvxr": {
    "en": "/exercise-images/2b__cmuli7id100af6krhhu8pqvxr__components.png",
    "es": "/exercise-images/2b__cmuli7id100af6krhhu8pqvxr__components.png"
  },
  "cmuli7id700ak6krh8bigbmga": {
    "en": "/exercise-images/2b__cmuli7id700ak6krh8bigbmga__components.png",
    "es": "/exercise-images/2b__cmuli7id700ak6krh8bigbmga__components.png"
  },
  "cmuli7idc00ap6krh5mfeay9a": {
    "en": "/exercise-images/2b__cmuli7idc00ap6krh5mfeay9a__components.png",
    "es": "/exercise-images/2b__cmuli7idc00ap6krh5mfeay9a__components.png"
  },
  "cmuli7idi00au6krhz2miw5iw": {
    "en": "/exercise-images/2b__cmuli7idi00au6krhz2miw5iw__grouped.png",
    "es": "/exercise-images/2b__cmuli7idi00au6krhz2miw5iw__grouped.png"
  },
  "cmuli7idl00az6krhkz59pwlo": {
    "en": "/exercise-images/2b__cmuli7idl00az6krhkz59pwlo__sharing.png",
    "es": "/exercise-images/2b__cmuli7idl00az6krhkz59pwlo__sharing.png"
  },
  "cmuli7idr00b46krhrn9wqjin": {
    "en": "/exercise-images/2b__cmuli7idr00b46krhrn9wqjin__coins.png",
    "es": "/exercise-images/2b__cmuli7idr00b46krhrn9wqjin__coins.png"
  },
  "cmuli7ieg00bu6krhju9oilzc": {
    "en": "/exercise-images/2b__cmuli7ieg00bu6krhju9oilzc__grouped.png",
    "es": "/exercise-images/2b__cmuli7ieg00bu6krhju9oilzc__grouped.png"
  },
  "cmuli7iem00bz6krhr5xke1eb": {
    "en": "/exercise-images/2b__cmuli7iem00bz6krhr5xke1eb__grouped.png",
    "es": "/exercise-images/2b__cmuli7iem00bz6krhr5xke1eb__grouped.png"
  },
  "cmuli7ieq00c46krhb68c7w70": {
    "en": "/exercise-images/2b__cmuli7ieq00c46krhb68c7w70__grouped.png",
    "es": "/exercise-images/2b__cmuli7ieq00c46krhb68c7w70__grouped.png"
  },
  "cmuli7iew00c96krh8aht6m84": {
    "en": "/exercise-images/2b__cmuli7iew00c96krh8aht6m84__grouped.png",
    "es": "/exercise-images/2b__cmuli7iew00c96krh8aht6m84__grouped.png"
  },
  "cmuli7if000ce6krhb3bywjku": {
    "en": "/exercise-images/2b__cmuli7if000ce6krhb3bywjku__grouped.png",
    "es": "/exercise-images/2b__cmuli7if000ce6krhb3bywjku__grouped.png"
  },
  "cmuli7ifa00co6krh4enolik7": {
    "en": "/exercise-images/2b__cmuli7ifa00co6krh4enolik7__grouped.png",
    "es": "/exercise-images/2b__cmuli7ifa00co6krh4enolik7__grouped.png"
  },
  "cmuli7iff00ct6krhkn6bnq78": {
    "en": "/exercise-images/2b__cmuli7iff00ct6krhkn6bnq78__grouped.png",
    "es": "/exercise-images/2b__cmuli7iff00ct6krhkn6bnq78__grouped.png"
  },
  "cmuli7imf00jr6krhho4qw7h0": {
    "en": "/exercise-images/3b__cmuli7imf00jr6krhho4qw7h0__place_value.png",
    "es": "/exercise-images/3b__cmuli7imf00jr6krhho4qw7h0__place_value.png"
  },
  "cmuli7imj00jw6krhliati7df": {
    "en": "/exercise-images/3b__cmuli7imj00jw6krhliati7df__components.png",
    "es": "/exercise-images/3b__cmuli7imj00jw6krhliati7df__components.png"
  },
  "cmuli7imo00k16krhd2mkevw0": {
    "en": "/exercise-images/3b__cmuli7imo00k16krhd2mkevw0__place_value.png",
    "es": "/exercise-images/3b__cmuli7imo00k16krhd2mkevw0__place_value.png"
  },
  "cmuli7imr00k66krhi2i4iks4": {
    "en": "/exercise-images/3b__cmuli7imr00k66krhi2i4iks4__place_value.png",
    "es": "/exercise-images/3b__cmuli7imr00k66krhi2i4iks4__place_value.png"
  },
  "cmuli7in200kg6krhanp3tnoq": {
    "en": "/exercise-images/3b__cmuli7in200kg6krhanp3tnoq__components.png",
    "es": "/exercise-images/3b__cmuli7in200kg6krhanp3tnoq__components.png"
  },
  "cmuli7in600kl6krhsv69n5fm": {
    "en": "/exercise-images/3b__cmuli7in600kl6krhsv69n5fm__place_value.png",
    "es": "/exercise-images/3b__cmuli7in600kl6krhsv69n5fm__place_value.png"
  },
  "cmuli7ina00kq6krhyxx32vtw": {
    "en": "/exercise-images/3b__cmuli7ina00kq6krhyxx32vtw__components.png",
    "es": "/exercise-images/3b__cmuli7ina00kq6krhyxx32vtw__components.png"
  },
  "cmuli7ink00l06krhmig612dj": {
    "en": "/exercise-images/3b__cmuli7ink00l06krhmig612dj__place_value.png",
    "es": "/exercise-images/3b__cmuli7ink00l06krhmig612dj__place_value.png"
  },
  "cmuli7iq800nu6krhucj0rtrg": {
    "en": "/exercise-images/3b__cmuli7iq800nu6krhucj0rtrg__grouped.png",
    "es": "/exercise-images/3b__cmuli7iq800nu6krhucj0rtrg__grouped.png"
  },
  "cmuli7iqc00nz6krhoc082q3i": {
    "en": "/exercise-images/3b__cmuli7iqc00nz6krhoc082q3i__grouped.png",
    "es": "/exercise-images/3b__cmuli7iqc00nz6krhoc082q3i__grouped.png"
  },
  "cmuli7iqw00ok6krhab48wf9v": {
    "en": "/exercise-images/3b__cmuli7iqw00ok6krhab48wf9v__sharing.png",
    "es": "/exercise-images/3b__cmuli7iqw00ok6krhab48wf9v__sharing.png"
  },
  "cmuli7ir800ou6krhvgh4sflp": {
    "en": "/exercise-images/3b__cmuli7ir800ou6krhvgh4sflp__sharing.png",
    "es": "/exercise-images/3b__cmuli7ir800ou6krhvgh4sflp__sharing.png"
  },
  "cmuli7ird00oz6krhj5a6eh2y": {
    "en": "/exercise-images/3b__cmuli7ird00oz6krhj5a6eh2y__sharing.png",
    "es": "/exercise-images/3b__cmuli7ird00oz6krhj5a6eh2y__sharing.png"
  },
  "cmuli7irq00pe6krhnqcwobqa": {
    "en": "/exercise-images/3b__cmuli7irq00pe6krhnqcwobqa__sharing.png",
    "es": "/exercise-images/3b__cmuli7irq00pe6krhnqcwobqa__sharing.png"
  },
  "cmuli7iz600ws6krh0hp3r09q": {
    "en": "/exercise-images/4b__cmuli7iz600ws6krh0hp3r09q__components.png",
    "es": "/exercise-images/4b__cmuli7iz600ws6krh0hp3r09q__components.png"
  },
  "cmuli7iza00wx6krhtrcusl29": {
    "en": "/exercise-images/4b__cmuli7iza00wx6krhtrcusl29__place_value.png",
    "es": "/exercise-images/4b__cmuli7iza00wx6krhtrcusl29__place_value.png"
  },
  "cmuli7ize00x26krh50ovtlz7": {
    "en": "/exercise-images/4b__cmuli7ize00x26krh50ovtlz7__sequence.png",
    "es": "/exercise-images/4b__cmuli7ize00x26krh50ovtlz7__sequence.png"
  },
  "cmuli7izj00x76krhh5d3h7iz": {
    "en": "/exercise-images/4b__cmuli7izj00x76krhh5d3h7iz__place_value.png",
    "es": "/exercise-images/4b__cmuli7izj00x76krhh5d3h7iz__place_value.png"
  },
  "cmuli7j0200xr6krhc16oh7wf": {
    "en": "/exercise-images/4b__cmuli7j0200xr6krhc16oh7wf__components.png",
    "es": "/exercise-images/4b__cmuli7j0200xr6krhc16oh7wf__components.png"
  },
  "cmuli7j0j00yc6krhue3bw6ql": {
    "en": "/exercise-images/4b__cmuli7j0j00yc6krhue3bw6ql__repeated_quantity.png",
    "es": "/exercise-images/4b__cmuli7j0j00yc6krhue3bw6ql__repeated_quantity.png"
  },
  "cmuli7j1700z16krhm40sczwf": {
    "en": "/exercise-images/4b__cmuli7j1700z16krhm40sczwf__repeated_quantity.png",
    "es": "/exercise-images/4b__cmuli7j1700z16krhm40sczwf__repeated_quantity.png"
  },
  "cmuli7j1l00zh6krh4gpn2zv8": {
    "en": "/exercise-images/4b__cmuli7j1l00zh6krh4gpn2zv8__sharing.png",
    "es": "/exercise-images/4b__cmuli7j1l00zh6krh4gpn2zv8__sharing.png"
  },
  "cmuli7j1z00zw6krhnwfiyyul": {
    "en": "/exercise-images/4b__cmuli7j1z00zw6krhnwfiyyul__sharing.png",
    "es": "/exercise-images/4b__cmuli7j1z00zw6krhnwfiyyul__sharing.png"
  },
  "cmuli7j2301016krhozy666a5": {
    "en": "/exercise-images/4b__cmuli7j2301016krhozy666a5__sharing.png",
    "es": "/exercise-images/4b__cmuli7j2301016krhozy666a5__sharing.png"
  },
  "cmuli7j2c010b6krhs0euuk04": {
    "en": "/exercise-images/4b__cmuli7j2c010b6krhs0euuk04__sharing.png",
    "es": "/exercise-images/4b__cmuli7j2c010b6krhs0euuk04__sharing.png"
  },
  "cmuli7j2g010g6krhif2ia6m8": {
    "en": "/exercise-images/4b__cmuli7j2g010g6krhif2ia6m8__sharing.png",
    "es": "/exercise-images/4b__cmuli7j2g010g6krhif2ia6m8__sharing.png"
  },
  "cmuli7j8k01706krhdvcldwmf": {
    "en": "/exercise-images/5b__cmuli7j8k01706krhdvcldwmf__place_value.png",
    "es": "/exercise-images/5b__cmuli7j8k01706krhdvcldwmf__place_value.png"
  },
  "cmuli7j8p01756krhybpjahmm": {
    "en": "/exercise-images/5b__cmuli7j8p01756krhybpjahmm__place_value.png",
    "es": "/exercise-images/5b__cmuli7j8p01756krhybpjahmm__place_value.png"
  },
  "cmuli7j8x017f6krh509f8a4h": {
    "en": "/exercise-images/5b__cmuli7j8x017f6krh509f8a4h__components.png",
    "es": "/exercise-images/5b__cmuli7j8x017f6krh509f8a4h__components.png"
  },
  "cmuli7j9f017z6krhsw3te927": {
    "en": "/exercise-images/5b__cmuli7j9f017z6krhsw3te927__place_value.png",
    "es": "/exercise-images/5b__cmuli7j9f017z6krhsw3te927__place_value.png"
  },
  "cmuli7j9k01846krhj86dgfx5": {
    "en": "/exercise-images/5b__cmuli7j9k01846krhj86dgfx5__sharing.png",
    "es": "/exercise-images/5b__cmuli7j9k01846krhj86dgfx5__sharing.png"
  },
  "cmuli7jah01946krhn0aen5k6": {
    "en": "/exercise-images/5b__cmuli7jah01946krhn0aen5k6__sharing.png",
    "es": "/exercise-images/5b__cmuli7jah01946krhn0aen5k6__sharing.png"
  },
  "cmuli7jam01996krh7gne4n5s": {
    "en": "/exercise-images/5b__cmuli7jam01996krh7gne4n5s__sharing.png",
    "es": "/exercise-images/5b__cmuli7jam01996krh7gne4n5s__sharing.png"
  },
  "cmuli7jaq019e6krh8wb418gj": {
    "en": "/exercise-images/5b__cmuli7jaq019e6krh8wb418gj__sharing.png",
    "es": "/exercise-images/5b__cmuli7jaq019e6krh8wb418gj__sharing.png"
  },
  "cmuli7jav019j6krh6y1h9fzn": {
    "en": "/exercise-images/5b__cmuli7jav019j6krh6y1h9fzn__sharing.png",
    "es": "/exercise-images/5b__cmuli7jav019j6krh6y1h9fzn__sharing.png"
  },
  "cmuli7jb6019t6krh8be8aq63": {
    "en": "/exercise-images/5b__cmuli7jb6019t6krh8be8aq63__sharing.png",
    "es": "/exercise-images/5b__cmuli7jb6019t6krh8be8aq63__sharing.png"
  },
  "cmuli7jba019y6krhzwe0h9lf": {
    "en": "/exercise-images/5b__cmuli7jba019y6krhzwe0h9lf__sharing.png",
    "es": "/exercise-images/5b__cmuli7jba019y6krhzwe0h9lf__sharing.png"
  },
  "cmuli7jm601kq6krhxzi4wmsf": {
    "en": "/exercise-images/6b__cmuli7jm601kq6krhxzi4wmsf__barras.png",
    "es": "/exercise-images/6b__cmuli7jm601kq6krhxzi4wmsf__barras.png"
  },
  "cmuli7jmb01kv6krh2m1dqy06": {
    "en": "/exercise-images/6b__cmuli7jmb01kv6krh2m1dqy06__barras.png",
    "es": "/exercise-images/6b__cmuli7jmb01kv6krh2m1dqy06__barras.png"
  },
  "cmuli7jmf01l06krh0wpfrljf": {
    "en": "/exercise-images/6b__cmuli7jmf01l06krh0wpfrljf__barras.png",
    "es": "/exercise-images/6b__cmuli7jmf01l06krh0wpfrljf__barras.png"
  },
  "cmuli7jml01l56krh0upwgnss": {
    "en": "/exercise-images/6b__cmuli7jml01l56krh0upwgnss__barras.png",
    "es": "/exercise-images/6b__cmuli7jml01l56krh0upwgnss__barras.png"
  },
  "cmuli7jmp01la6krhtssgy07l": {
    "en": "/exercise-images/6b__cmuli7jmp01la6krhtssgy07l__barras.png",
    "es": "/exercise-images/6b__cmuli7jmp01la6krhtssgy07l__barras.png"
  },
  "cmuli7jmu01lf6krhw5z9qmq7": {
    "en": "/exercise-images/6b__cmuli7jmu01lf6krhw5z9qmq7__barras.png",
    "es": "/exercise-images/6b__cmuli7jmu01lf6krhw5z9qmq7__barras.png"
  },
  "cmuli7jmy01lk6krhu2rxrmtw": {
    "en": "/exercise-images/6b__cmuli7jmy01lk6krhu2rxrmtw__barras.png",
    "es": "/exercise-images/6b__cmuli7jmy01lk6krhu2rxrmtw__barras.png"
  },
  "cmuli7jn201lp6krhcrh6eomm": {
    "en": "/exercise-images/6b__cmuli7jn201lp6krhcrh6eomm__barras.png",
    "es": "/exercise-images/6b__cmuli7jn201lp6krhcrh6eomm__barras.png"
  },
  "cmuli7jn801lu6krhkcd21jp3": {
    "en": "/exercise-images/6b__cmuli7jn801lu6krhkcd21jp3__barras.png",
    "es": "/exercise-images/6b__cmuli7jn801lu6krhkcd21jp3__barras.png"
  },
  "cmuli7jnb01lz6krhbvkav95b": {
    "en": "/exercise-images/6b__cmuli7jnb01lz6krhbvkav95b__barras.png",
    "es": "/exercise-images/6b__cmuli7jnb01lz6krhbvkav95b__barras.png"
  },
  "cmulu2utn02614crh2xsm6b7w": {
    "en": "/exercise-images/2b__cmulu2utn02614crh2xsm6b7w__place_value.png",
    "es": "/exercise-images/2b__cmulu2utn02614crh2xsm6b7w__place_value.png"
  },
  "cmulu2uts02664crh33zfpq26": {
    "en": "/exercise-images/2b__cmulu2uts02664crh33zfpq26__grouped.png",
    "es": "/exercise-images/2b__cmulu2uts02664crh33zfpq26__grouped.png"
  },
  "cmulu2utv026b4crhk4b5bh94": {
    "en": "/exercise-images/2b__cmulu2utv026b4crhk4b5bh94__coins.png",
    "es": "/exercise-images/2b__cmulu2utv026b4crhk4b5bh94__coins.png"
  },
  "cmulu2uu1026g4crh44s3w3fu": {
    "en": "/exercise-images/2b__cmulu2uu1026g4crh44s3w3fu__components.png",
    "es": "/exercise-images/2b__cmulu2uu1026g4crh44s3w3fu__components.png"
  },
  "cmulu2uu9026q4crhxbh48vcz": {
    "en": "/exercise-images/2b__cmulu2uu9026q4crhxbh48vcz__place_value.png",
    "es": "/exercise-images/2b__cmulu2uu9026q4crhxbh48vcz__place_value.png"
  },
  "cmulu2uui02704crhrmzd1l2j": {
    "en": "/exercise-images/2b__cmulu2uui02704crhrmzd1l2j__components.png",
    "es": "/exercise-images/2b__cmulu2uui02704crhrmzd1l2j__components.png"
  },
  "cmulu2uun02754crh59o08n3k": {
    "en": "/exercise-images/2b__cmulu2uun02754crh59o08n3k__components.png",
    "es": "/exercise-images/2b__cmulu2uun02754crh59o08n3k__components.png"
  },
  "cmulu2uur027a4crh8aw8ah0e": {
    "en": "/exercise-images/2b__cmulu2uur027a4crh8aw8ah0e__components.png",
    "es": "/exercise-images/2b__cmulu2uur027a4crh8aw8ah0e__components.png"
  },
  "cmulu2uuw027f4crhdvlixk3e": {
    "en": "/exercise-images/2b__cmulu2uuw027f4crhdvlixk3e__grouped.png",
    "es": "/exercise-images/2b__cmulu2uuw027f4crhdvlixk3e__grouped.png"
  },
  "cmulu2uv1027k4crhsxwhmxdd": {
    "en": "/exercise-images/2b__cmulu2uv1027k4crhsxwhmxdd__sharing.png",
    "es": "/exercise-images/2b__cmulu2uv1027k4crhsxwhmxdd__sharing.png"
  },
  "cmulu2uv6027p4crh0niytncb": {
    "en": "/exercise-images/2b__cmulu2uv6027p4crh0niytncb__grouped.png",
    "es": "/exercise-images/2b__cmulu2uv6027p4crh0niytncb__grouped.png"
  },
  "cmulu2uve027z4crhildqlwtz": {
    "en": "/exercise-images/2b__cmulu2uve027z4crhildqlwtz__components.png",
    "es": "/exercise-images/2b__cmulu2uve027z4crhildqlwtz__components.png"
  },
  "cmulu2uvk02844crh9b6hxsje": {
    "en": "/exercise-images/2b__cmulu2uvk02844crh9b6hxsje__grouped.png",
    "es": "/exercise-images/2b__cmulu2uvk02844crh9b6hxsje__grouped.png"
  },
  "cmulu2uvp02894crh19pb8yyn": {
    "en": "/exercise-images/2b__cmulu2uvp02894crh19pb8yyn__components.png",
    "es": "/exercise-images/2b__cmulu2uvp02894crh19pb8yyn__components.png"
  },
  "cmulu2uvu028e4crh5w60962b": {
    "en": "/exercise-images/2b__cmulu2uvu028e4crh5w60962b__components.png",
    "es": "/exercise-images/2b__cmulu2uvu028e4crh5w60962b__components.png"
  },
  "cmulu2uvy028j4crhatkcxomf": {
    "en": "/exercise-images/2b__cmulu2uvy028j4crhatkcxomf__grouped.png",
    "es": "/exercise-images/2b__cmulu2uvy028j4crhatkcxomf__grouped.png"
  },
  "cmulu2uw4028o4crh4kjs14eq": {
    "en": "/exercise-images/2b__cmulu2uw4028o4crh4kjs14eq__grouped.png",
    "es": "/exercise-images/2b__cmulu2uw4028o4crh4kjs14eq__grouped.png"
  },
  "cmulu2uw8028t4crhmh6y0spl": {
    "en": "/exercise-images/2b__cmulu2uw8028t4crhmh6y0spl__sharing.png",
    "es": "/exercise-images/2b__cmulu2uw8028t4crhmh6y0spl__sharing.png"
  },
  "cmulu2uwd028y4crhkdlhvwuq": {
    "en": "/exercise-images/2b__cmulu2uwd028y4crhkdlhvwuq__grouped.png",
    "es": "/exercise-images/2b__cmulu2uwd028y4crhkdlhvwuq__grouped.png"
  },
  "cmulu2uwh02934crh8jec4w6z": {
    "en": "/exercise-images/2b__cmulu2uwh02934crh8jec4w6z__sharing.png",
    "es": "/exercise-images/2b__cmulu2uwh02934crh8jec4w6z__sharing.png"
  },
  "cmulu2uwm02984crhqpwugetx": {
    "en": "/exercise-images/2b__cmulu2uwm02984crhqpwugetx__grouped.png",
    "es": "/exercise-images/2b__cmulu2uwm02984crhqpwugetx__grouped.png"
  },
  "cmulu2uwp029d4crh6ugy4p92": {
    "en": "/exercise-images/2b__cmulu2uwp029d4crh6ugy4p92__components.png",
    "es": "/exercise-images/2b__cmulu2uwp029d4crh6ugy4p92__components.png"
  },
  "cmulu2uwu029i4crhzzkm3hlm": {
    "en": "/exercise-images/2b__cmulu2uwu029i4crhzzkm3hlm__grouped.png",
    "es": "/exercise-images/2b__cmulu2uwu029i4crhzzkm3hlm__grouped.png"
  },
  "cmulu2uwy029n4crhqmbtwzrw": {
    "en": "/exercise-images/2b__cmulu2uwy029n4crhqmbtwzrw__grouped.png",
    "es": "/exercise-images/2b__cmulu2uwy029n4crhqmbtwzrw__grouped.png"
  },
  "cmulu2uxq029s4crhn90ags8a": {
    "en": "/exercise-images/2b__cmulu2uxq029s4crhn90ags8a__grouped.png",
    "es": "/exercise-images/2b__cmulu2uxq029s4crhn90ags8a__grouped.png"
  },
  "cmulu2uxy02a24crhp7wlkiw3": {
    "en": "/exercise-images/2b__cmulu2uxy02a24crhp7wlkiw3__grouped.png",
    "es": "/exercise-images/2b__cmulu2uxy02a24crhp7wlkiw3__grouped.png"
  },
  "cmulu2uy302a74crhdegfmh3g": {
    "en": "/exercise-images/2b__cmulu2uy302a74crhdegfmh3g__grouped.png",
    "es": "/exercise-images/2b__cmulu2uy302a74crhdegfmh3g__grouped.png"
  },
  "cmulu2uyc02ah4crhglcun9ar": {
    "en": "/exercise-images/2b__cmulu2uyc02ah4crhglcun9ar__grouped.png",
    "es": "/exercise-images/2b__cmulu2uyc02ah4crhglcun9ar__grouped.png"
  },
  "cmulu2uyf02am4crhori4ukrz": {
    "en": "/exercise-images/2b__cmulu2uyf02am4crhori4ukrz__grouped.png",
    "es": "/exercise-images/2b__cmulu2uyf02am4crhori4ukrz__grouped.png"
  },
  "cmulu2uyk02ar4crhypctvh06": {
    "en": "/exercise-images/2b__cmulu2uyk02ar4crhypctvh06__grouped.png",
    "es": "/exercise-images/2b__cmulu2uyk02ar4crhypctvh06__grouped.png"
  },
  "cmulu2uyo02aw4crhydoy8ni3": {
    "en": "/exercise-images/2b__cmulu2uyo02aw4crhydoy8ni3__grouped.png",
    "es": "/exercise-images/2b__cmulu2uyo02aw4crhydoy8ni3__grouped.png"
  },
  "cmulu2uyt02b14crhp3uzh5yc": {
    "en": "/exercise-images/2b__cmulu2uyt02b14crhp3uzh5yc__grouped.png",
    "es": "/exercise-images/2b__cmulu2uyt02b14crhp3uzh5yc__grouped.png"
  },
  "cmulu2uyw02b64crhkq22awrw": {
    "en": "/exercise-images/2b__cmulu2uyw02b64crhkq22awrw__grouped.png",
    "es": "/exercise-images/2b__cmulu2uyw02b64crhkq22awrw__grouped.png"
  },
  "cmulu2uz202bb4crhf09k9z96": {
    "en": "/exercise-images/2b__cmulu2uz202bb4crhf09k9z96__grouped.png",
    "es": "/exercise-images/2b__cmulu2uz202bb4crhf09k9z96__grouped.png"
  },
  "cmulu2uz602bg4crhuxa1iwrk": {
    "en": "/exercise-images/2b__cmulu2uz602bg4crhuxa1iwrk__grouped.png",
    "es": "/exercise-images/2b__cmulu2uz602bg4crhuxa1iwrk__grouped.png"
  },
  "cmulu2uz902bl4crhykab19oy": {
    "en": "/exercise-images/2b__cmulu2uz902bl4crhykab19oy__grouped.png",
    "es": "/exercise-images/2b__cmulu2uz902bl4crhykab19oy__grouped.png"
  },
  "cmulu2uzf02bq4crheunyhbjy": {
    "en": "/exercise-images/2b__cmulu2uzf02bq4crheunyhbjy__grouped.png",
    "es": "/exercise-images/2b__cmulu2uzf02bq4crheunyhbjy__grouped.png"
  },
  "cmulu2uzi02bv4crhztcu1mmm": {
    "en": "/exercise-images/2b__cmulu2uzi02bv4crhztcu1mmm__grouped.png",
    "es": "/exercise-images/2b__cmulu2uzi02bv4crhztcu1mmm__grouped.png"
  },
  "cmulu2uzn02c04crhn8ne1131": {
    "en": "/exercise-images/2b__cmulu2uzn02c04crhn8ne1131__grouped.png",
    "es": "/exercise-images/2b__cmulu2uzn02c04crhn8ne1131__grouped.png"
  },
  "cmulu2uzv02ca4crhk1zac3na": {
    "en": "/exercise-images/2b__cmulu2uzv02ca4crhk1zac3na__grouped.png",
    "es": "/exercise-images/2b__cmulu2uzv02ca4crhk1zac3na__grouped.png"
  },
  "cmulu2v0602ck4crhf53usb70": {
    "en": "/exercise-images/2b__cmulu2v0602ck4crhf53usb70__grouped.png",
    "es": "/exercise-images/2b__cmulu2v0602ck4crhf53usb70__grouped.png"
  },
  "cmulu2v0e02cu4crhq4xnheil": {
    "en": "/exercise-images/2b__cmulu2v0e02cu4crhq4xnheil__grouped.png",
    "es": "/exercise-images/2b__cmulu2v0e02cu4crhq4xnheil__grouped.png"
  },
  "cmulu2v0j02cz4crhzlf8hmd7": {
    "en": "/exercise-images/2b__cmulu2v0j02cz4crhzlf8hmd7__grouped.png",
    "es": "/exercise-images/2b__cmulu2v0j02cz4crhzlf8hmd7__grouped.png"
  },
  "cmulu2v0m02d44crhrvs3hlji": {
    "en": "/exercise-images/2b__cmulu2v0m02d44crhrvs3hlji__grouped.png",
    "es": "/exercise-images/2b__cmulu2v0m02d44crhrvs3hlji__grouped.png"
  },
  "cmulu2v0r02d94crhia2kw4oo": {
    "en": "/exercise-images/2b__cmulu2v0r02d94crhia2kw4oo__grouped.png",
    "es": "/exercise-images/2b__cmulu2v0r02d94crhia2kw4oo__grouped.png"
  },
  "cmulu2v0u02de4crhuvcu10pu": {
    "en": "/exercise-images/2b__cmulu2v0u02de4crhuvcu10pu__grouped.png",
    "es": "/exercise-images/2b__cmulu2v0u02de4crhuvcu10pu__grouped.png"
  },
  "cmulu2v1302dj4crh2936qga9": {
    "en": "/exercise-images/2b__cmulu2v1302dj4crh2936qga9__grouped.png",
    "es": "/exercise-images/2b__cmulu2v1302dj4crh2936qga9__grouped.png"
  },
  "cmulu2v1802do4crh7pam9phz": {
    "en": "/exercise-images/2b__cmulu2v1802do4crh7pam9phz__grouped.png",
    "es": "/exercise-images/2b__cmulu2v1802do4crh7pam9phz__grouped.png"
  },
  "cmulu2v1q02dy4crhfiefhspf": {
    "en": "/exercise-images/2b__cmulu2v1q02dy4crhfiefhspf__grouped.png",
    "es": "/exercise-images/2b__cmulu2v1q02dy4crhfiefhspf__grouped.png"
  },
  "cmulu2v1u02e34crhvx5b9uxn": {
    "en": "/exercise-images/2b__cmulu2v1u02e34crhvx5b9uxn__grouped.png",
    "es": "/exercise-images/2b__cmulu2v1u02e34crhvx5b9uxn__grouped.png"
  },
  "cmulu2v1z02e84crhfp02mk6o": {
    "en": "/exercise-images/2b__cmulu2v1z02e84crhfp02mk6o__grouped.png",
    "es": "/exercise-images/2b__cmulu2v1z02e84crhfp02mk6o__grouped.png"
  },
  "cmulu2v2202ed4crhxpjou38f": {
    "en": "/exercise-images/2b__cmulu2v2202ed4crhxpjou38f__grouped.png",
    "es": "/exercise-images/2b__cmulu2v2202ed4crhxpjou38f__grouped.png"
  },
  "cmulu2v2702ei4crh8dh0aypc": {
    "en": "/exercise-images/2b__cmulu2v2702ei4crh8dh0aypc__grouped.png",
    "es": "/exercise-images/2b__cmulu2v2702ei4crh8dh0aypc__grouped.png"
  },
  "cmulu2v2c02en4crhu2zc0kqd": {
    "en": "/exercise-images/2b__cmulu2v2c02en4crhu2zc0kqd__grouped.png",
    "es": "/exercise-images/2b__cmulu2v2c02en4crhu2zc0kqd__grouped.png"
  },
  "cmulu2v2f02es4crhnv0wab7v": {
    "en": "/exercise-images/2b__cmulu2v2f02es4crhnv0wab7v__grouped.png",
    "es": "/exercise-images/2b__cmulu2v2f02es4crhnv0wab7v__grouped.png"
  },
  "cmulu2v2z02fc4crh3se2ftg6": {
    "en": "/exercise-images/2b__cmulu2v2z02fc4crh3se2ftg6__grouped.png",
    "es": "/exercise-images/2b__cmulu2v2z02fc4crh3se2ftg6__grouped.png"
  },
  "cmulu2v3402fh4crhpoa8413k": {
    "en": "/exercise-images/2b__cmulu2v3402fh4crhpoa8413k__grouped.png",
    "es": "/exercise-images/2b__cmulu2v3402fh4crhpoa8413k__grouped.png"
  },
  "cmulu2v3702fm4crhfegkusnp": {
    "en": "/exercise-images/2b__cmulu2v3702fm4crhfegkusnp__grouped.png",
    "es": "/exercise-images/2b__cmulu2v3702fm4crhfegkusnp__grouped.png"
  },
  "cmulu2v3c02fr4crhv9g9xtue": {
    "en": "/exercise-images/2b__cmulu2v3c02fr4crhv9g9xtue__grouped.png",
    "es": "/exercise-images/2b__cmulu2v3c02fr4crhv9g9xtue__grouped.png"
  },
  "cmulu2v3l02g14crhu704dply": {
    "en": "/exercise-images/2b__cmulu2v3l02g14crhu704dply__grouped.png",
    "es": "/exercise-images/2b__cmulu2v3l02g14crhu704dply__grouped.png"
  },
  "cmulu2v3q02g64crh0ds912yf": {
    "en": "/exercise-images/2b__cmulu2v3q02g64crh0ds912yf__grouped.png",
    "es": "/exercise-images/2b__cmulu2v3q02g64crh0ds912yf__grouped.png"
  },
  "cmulu2v4202gl4crh7qkmz7fj": {
    "en": "/exercise-images/2b__cmulu2v4202gl4crh7qkmz7fj__grouped.png",
    "es": "/exercise-images/2b__cmulu2v4202gl4crh7qkmz7fj__grouped.png"
  },
  "cmulu2v4b02gv4crh7xun9sxg": {
    "en": "/exercise-images/2b__cmulu2v4b02gv4crh7xun9sxg__grouped.png",
    "es": "/exercise-images/2b__cmulu2v4b02gv4crh7xun9sxg__grouped.png"
  },
  "cmulu2v4f02h04crhz5z98o5z": {
    "en": "/exercise-images/2b__cmulu2v4f02h04crhz5z98o5z__grouped.png",
    "es": "/exercise-images/2b__cmulu2v4f02h04crhz5z98o5z__grouped.png"
  },
  "cmulu2v4k02h54crhb7kqntzv": {
    "en": "/exercise-images/2b__cmulu2v4k02h54crhb7kqntzv__grouped.png",
    "es": "/exercise-images/2b__cmulu2v4k02h54crhb7kqntzv__grouped.png"
  },
  "cmulu2v4o02ha4crh3sr5h10s": {
    "en": "/exercise-images/2b__cmulu2v4o02ha4crh3sr5h10s__grouped.png",
    "es": "/exercise-images/2b__cmulu2v4o02ha4crh3sr5h10s__grouped.png"
  },
  "cmulu2v4t02hf4crhqp82pl98": {
    "en": "/exercise-images/2b__cmulu2v4t02hf4crhqp82pl98__grouped.png",
    "es": "/exercise-images/2b__cmulu2v4t02hf4crhqp82pl98__grouped.png"
  },
  "cmulu2v4w02hk4crhxsihz3fl": {
    "en": "/exercise-images/2b__cmulu2v4w02hk4crhxsihz3fl__grouped.png",
    "es": "/exercise-images/2b__cmulu2v4w02hk4crhxsihz3fl__grouped.png"
  },
  "cmulu2v5102hp4crh8e6hc0lg": {
    "en": "/exercise-images/2b__cmulu2v5102hp4crh8e6hc0lg__grouped.png",
    "es": "/exercise-images/2b__cmulu2v5102hp4crh8e6hc0lg__grouped.png"
  },
  "cmulu2v5402hu4crhf4ypycrs": {
    "en": "/exercise-images/2b__cmulu2v5402hu4crhf4ypycrs__grouped.png",
    "es": "/exercise-images/2b__cmulu2v5402hu4crhf4ypycrs__grouped.png"
  },
  "cmulu2v5d02i44crhc756apgs": {
    "en": "/exercise-images/2b__cmulu2v5d02i44crhc756apgs__grouped.png",
    "es": "/exercise-images/2b__cmulu2v5d02i44crhc756apgs__grouped.png"
  },
  "cmulu2v5h02i94crhfc4x8lb5": {
    "en": "/exercise-images/2b__cmulu2v5h02i94crhfc4x8lb5__grouped.png",
    "es": "/exercise-images/2b__cmulu2v5h02i94crhfc4x8lb5__grouped.png"
  },
  "cmulu2v5n02ie4crho3573wzn": {
    "en": "/exercise-images/2b__cmulu2v5n02ie4crho3573wzn__grouped.png",
    "es": "/exercise-images/2b__cmulu2v5n02ie4crho3573wzn__grouped.png"
  },
  "cmulu2v5q02ij4crh1e0x9hfx": {
    "en": "/exercise-images/2b__cmulu2v5q02ij4crh1e0x9hfx__grouped.png",
    "es": "/exercise-images/2b__cmulu2v5q02ij4crh1e0x9hfx__grouped.png"
  },
  "cmulu2v5v02io4crhmnqjkokw": {
    "en": "/exercise-images/2b__cmulu2v5v02io4crhmnqjkokw__grouped.png",
    "es": "/exercise-images/2b__cmulu2v5v02io4crhmnqjkokw__grouped.png"
  },
  "cmulu2v5y02it4crhntbgnl7c": {
    "en": "/exercise-images/2b__cmulu2v5y02it4crhntbgnl7c__components.png",
    "es": "/exercise-images/2b__cmulu2v5y02it4crhntbgnl7c__components.png"
  },
  "cmulu2v6202iy4crherk7k83m": {
    "en": "/exercise-images/2b__cmulu2v6202iy4crherk7k83m__grouped.png",
    "es": "/exercise-images/2b__cmulu2v6202iy4crherk7k83m__grouped.png"
  },
  "cmulu2v6702j34crhmwg0bqoy": {
    "en": "/exercise-images/2b__cmulu2v6702j34crhmwg0bqoy__grouped.png",
    "es": "/exercise-images/2b__cmulu2v6702j34crhmwg0bqoy__grouped.png"
  },
  "cmulu2vxu039w4crha7h2ck6n": {
    "en": "/exercise-images/3b__cmulu2vxu039w4crha7h2ck6n__components.png",
    "es": "/exercise-images/3b__cmulu2vxu039w4crha7h2ck6n__components.png"
  },
  "cmulu2vy003a14crh6lc3dl3x": {
    "en": "/exercise-images/3b__cmulu2vy003a14crh6lc3dl3x__place_value.png",
    "es": "/exercise-images/3b__cmulu2vy003a14crh6lc3dl3x__place_value.png"
  },
  "cmulu2vy503a64crhj19ksr3h": {
    "en": "/exercise-images/3b__cmulu2vy503a64crhj19ksr3h__place_value.png",
    "es": "/exercise-images/3b__cmulu2vy503a64crhj19ksr3h__place_value.png"
  },
  "cmulu2vya03ab4crh7ijsbdfd": {
    "en": "/exercise-images/3b__cmulu2vya03ab4crh7ijsbdfd__components.png",
    "es": "/exercise-images/3b__cmulu2vya03ab4crh7ijsbdfd__components.png"
  },
  "cmulu2vye03ag4crhk7q7a6jb": {
    "en": "/exercise-images/3b__cmulu2vye03ag4crhk7q7a6jb__components.png",
    "es": "/exercise-images/3b__cmulu2vye03ag4crhk7q7a6jb__components.png"
  },
  "cmulu2vyk03al4crhc4v72iaj": {
    "en": "/exercise-images/3b__cmulu2vyk03al4crhc4v72iaj__place_value.png",
    "es": "/exercise-images/3b__cmulu2vyk03al4crhc4v72iaj__place_value.png"
  },
  "cmulu2vyu03av4crhrof7d4l1": {
    "en": "/exercise-images/3b__cmulu2vyu03av4crhrof7d4l1__place_value.png",
    "es": "/exercise-images/3b__cmulu2vyu03av4crhrof7d4l1__place_value.png"
  },
  "cmulu2vyx03b04crhiv9wwku8": {
    "en": "/exercise-images/3b__cmulu2vyx03b04crhiv9wwku8__components.png",
    "es": "/exercise-images/3b__cmulu2vyx03b04crhiv9wwku8__components.png"
  },
  "cmulu2vz103b54crhki58kaaw": {
    "en": "/exercise-images/3b__cmulu2vz103b54crhki58kaaw__components.png",
    "es": "/exercise-images/3b__cmulu2vz103b54crhki58kaaw__components.png"
  },
  "cmulu2vz703ba4crh371hqoc8": {
    "en": "/exercise-images/3b__cmulu2vz703ba4crh371hqoc8__components.png",
    "es": "/exercise-images/3b__cmulu2vz703ba4crh371hqoc8__components.png"
  },
  "cmulu2vzb03bf4crhsg94v155": {
    "en": "/exercise-images/3b__cmulu2vzb03bf4crhsg94v155__components.png",
    "es": "/exercise-images/3b__cmulu2vzb03bf4crhsg94v155__components.png"
  },
  "cmulu2vzf03bk4crh5ill0zs8": {
    "en": "/exercise-images/3b__cmulu2vzf03bk4crh5ill0zs8__place_value.png",
    "es": "/exercise-images/3b__cmulu2vzf03bk4crh5ill0zs8__place_value.png"
  },
  "cmulu2vzj03bp4crh2p73vypp": {
    "en": "/exercise-images/3b__cmulu2vzj03bp4crh2p73vypp__place_value.png",
    "es": "/exercise-images/3b__cmulu2vzj03bp4crh2p73vypp__place_value.png"
  },
  "cmulu2vzs03bz4crh2zeuqfj5": {
    "en": "/exercise-images/3b__cmulu2vzs03bz4crh2zeuqfj5__components.png",
    "es": "/exercise-images/3b__cmulu2vzs03bz4crh2zeuqfj5__components.png"
  },
  "cmulu2w0903ce4crhz1k7sd5s": {
    "en": "/exercise-images/3b__cmulu2w0903ce4crhz1k7sd5s__components.png",
    "es": "/exercise-images/3b__cmulu2w0903ce4crhz1k7sd5s__components.png"
  },
  "cmulu2w0c03cj4crhytgeybqp": {
    "en": "/exercise-images/3b__cmulu2w0c03cj4crhytgeybqp__place_value.png",
    "es": "/exercise-images/3b__cmulu2w0c03cj4crhytgeybqp__place_value.png"
  },
  "cmulu2w0h03co4crhl4nsnpxe": {
    "en": "/exercise-images/3b__cmulu2w0h03co4crhl4nsnpxe__components.png",
    "es": "/exercise-images/3b__cmulu2w0h03co4crhl4nsnpxe__components.png"
  },
  "cmulu2w0l03ct4crh3yy6e5nj": {
    "en": "/exercise-images/3b__cmulu2w0l03ct4crh3yy6e5nj__components.png",
    "es": "/exercise-images/3b__cmulu2w0l03ct4crh3yy6e5nj__components.png"
  },
  "cmulu2w0q03cy4crhsubjq1ck": {
    "en": "/exercise-images/3b__cmulu2w0q03cy4crhsubjq1ck__components.png",
    "es": "/exercise-images/3b__cmulu2w0q03cy4crhsubjq1ck__components.png"
  },
  "cmulu2w0t03d34crhsflaek3l": {
    "en": "/exercise-images/3b__cmulu2w0t03d34crhsflaek3l__place_value.png",
    "es": "/exercise-images/3b__cmulu2w0t03d34crhsflaek3l__place_value.png"
  },
  "cmulu2w8s03k14crhwjwo56ft": {
    "en": "/exercise-images/3b__cmulu2w8s03k14crhwjwo56ft__grouped.png",
    "es": "/exercise-images/3b__cmulu2w8s03k14crhwjwo56ft__grouped.png"
  },
  "cmulu2w8x03k64crh1o9fpwh4": {
    "en": "/exercise-images/3b__cmulu2w8x03k64crh1o9fpwh4__grouped.png",
    "es": "/exercise-images/3b__cmulu2w8x03k64crh1o9fpwh4__grouped.png"
  },
  "cmulu2w9103kb4crho7b76okx": {
    "en": "/exercise-images/3b__cmulu2w9103kb4crho7b76okx__grouped.png",
    "es": "/exercise-images/3b__cmulu2w9103kb4crho7b76okx__grouped.png"
  },
  "cmulu2w9403kg4crhcriootey": {
    "en": "/exercise-images/3b__cmulu2w9403kg4crhcriootey__grouped.png",
    "es": "/exercise-images/3b__cmulu2w9403kg4crhcriootey__grouped.png"
  },
  "cmulu2w9b03kl4crhrwiwjluh": {
    "en": "/exercise-images/3b__cmulu2w9b03kl4crhrwiwjluh__grouped.png",
    "es": "/exercise-images/3b__cmulu2w9b03kl4crhrwiwjluh__grouped.png"
  },
  "cmulu2w9k03kv4crhshl37ywc": {
    "en": "/exercise-images/3b__cmulu2w9k03kv4crhshl37ywc__grouped.png",
    "es": "/exercise-images/3b__cmulu2w9k03kv4crhshl37ywc__grouped.png"
  },
  "cmulu2w9o03l04crhq3vzpf1p": {
    "en": "/exercise-images/3b__cmulu2w9o03l04crhq3vzpf1p__grouped.png",
    "es": "/exercise-images/3b__cmulu2w9o03l04crhq3vzpf1p__grouped.png"
  },
  "cmulu2wa203lf4crhsiz0r8lk": {
    "en": "/exercise-images/3b__cmulu2wa203lf4crhsiz0r8lk__grouped.png",
    "es": "/exercise-images/3b__cmulu2wa203lf4crhsiz0r8lk__grouped.png"
  },
  "cmulu2wac03lp4crhw6gije5y": {
    "en": "/exercise-images/3b__cmulu2wac03lp4crhw6gije5y__grouped.png",
    "es": "/exercise-images/3b__cmulu2wac03lp4crhw6gije5y__grouped.png"
  },
  "cmulu2wag03lu4crhl5t1q8fd": {
    "en": "/exercise-images/3b__cmulu2wag03lu4crhl5t1q8fd__grouped.png",
    "es": "/exercise-images/3b__cmulu2wag03lu4crhl5t1q8fd__grouped.png"
  },
  "cmulu2wap03m44crhnan8oheq": {
    "en": "/exercise-images/3b__cmulu2wap03m44crhnan8oheq__grouped.png",
    "es": "/exercise-images/3b__cmulu2wap03m44crhnan8oheq__grouped.png"
  },
  "cmulu2was03m94crhkw4kdvyv": {
    "en": "/exercise-images/3b__cmulu2was03m94crhkw4kdvyv__grouped.png",
    "es": "/exercise-images/3b__cmulu2was03m94crhkw4kdvyv__grouped.png"
  },
  "cmulu2wbi03my4crhzxv3etrd": {
    "en": "/exercise-images/3b__cmulu2wbi03my4crhzxv3etrd__grouped.png",
    "es": "/exercise-images/3b__cmulu2wbi03my4crhzxv3etrd__grouped.png"
  },
  "cmulu2wbm03n34crhio7lx3ij": {
    "en": "/exercise-images/3b__cmulu2wbm03n34crhio7lx3ij__grouped.png",
    "es": "/exercise-images/3b__cmulu2wbm03n34crhio7lx3ij__grouped.png"
  },
  "cmulu2wcf03nx4crhcc37986h": {
    "en": "/exercise-images/3b__cmulu2wcf03nx4crhcc37986h__grouped.png",
    "es": "/exercise-images/3b__cmulu2wcf03nx4crhcc37986h__grouped.png"
  },
  "cmulu2wck03o24crhzlqi9193": {
    "en": "/exercise-images/3b__cmulu2wck03o24crhzlqi9193__grouped.png",
    "es": "/exercise-images/3b__cmulu2wck03o24crhzlqi9193__grouped.png"
  },
  "cmulu2wct03oc4crhb29jx072": {
    "en": "/exercise-images/3b__cmulu2wct03oc4crhb29jx072__grouped.png",
    "es": "/exercise-images/3b__cmulu2wct03oc4crhb29jx072__grouped.png"
  },
  "cmulu2wcx03oh4crhsxewvk37": {
    "en": "/exercise-images/3b__cmulu2wcx03oh4crhsxewvk37__grouped.png",
    "es": "/exercise-images/3b__cmulu2wcx03oh4crhsxewvk37__grouped.png"
  },
  "cmulu2wd503or4crhegxjuket": {
    "en": "/exercise-images/3b__cmulu2wd503or4crhegxjuket__grouped.png",
    "es": "/exercise-images/3b__cmulu2wd503or4crhegxjuket__grouped.png"
  },
  "cmulu2wd903ow4crhtlr6qrq0": {
    "en": "/exercise-images/3b__cmulu2wd903ow4crhtlr6qrq0__grouped.png",
    "es": "/exercise-images/3b__cmulu2wd903ow4crhtlr6qrq0__grouped.png"
  },
  "cmulu2we903pb4crh56kshwb7": {
    "en": "/exercise-images/3b__cmulu2we903pb4crh56kshwb7__sharing.png",
    "es": "/exercise-images/3b__cmulu2we903pb4crh56kshwb7__sharing.png"
  },
  "cmulu2wee03pg4crhzjb9tcuj": {
    "en": "/exercise-images/3b__cmulu2wee03pg4crhzjb9tcuj__sharing.png",
    "es": "/exercise-images/3b__cmulu2wee03pg4crhzjb9tcuj__sharing.png"
  },
  "cmulu2wev03q04crhl5w339ii": {
    "en": "/exercise-images/3b__cmulu2wev03q04crhl5w339ii__sharing.png",
    "es": "/exercise-images/3b__cmulu2wev03q04crhl5w339ii__sharing.png"
  },
  "cmulu2wf703qf4crh3hs5hnbl": {
    "en": "/exercise-images/3b__cmulu2wf703qf4crh3hs5hnbl__sharing.png",
    "es": "/exercise-images/3b__cmulu2wf703qf4crh3hs5hnbl__sharing.png"
  },
  "cmulu2wfd03qk4crhdldovl47": {
    "en": "/exercise-images/3b__cmulu2wfd03qk4crhdldovl47__sharing.png",
    "es": "/exercise-images/3b__cmulu2wfd03qk4crhdldovl47__sharing.png"
  },
  "cmulu2wfp03qz4crhay9hyh7c": {
    "en": "/exercise-images/3b__cmulu2wfp03qz4crhay9hyh7c__sharing.png",
    "es": "/exercise-images/3b__cmulu2wfp03qz4crhay9hyh7c__sharing.png"
  },
  "cmulu2wg603rj4crha0mb6nbb": {
    "en": "/exercise-images/3b__cmulu2wg603rj4crha0mb6nbb__sharing.png",
    "es": "/exercise-images/3b__cmulu2wg603rj4crha0mb6nbb__sharing.png"
  },
  "cmulu2wgb03ro4crh5wx80cca": {
    "en": "/exercise-images/3b__cmulu2wgb03ro4crh5wx80cca__sharing.png",
    "es": "/exercise-images/3b__cmulu2wgb03ro4crh5wx80cca__sharing.png"
  },
  "cmulu2wgp03s34crh5alb1xsq": {
    "en": "/exercise-images/3b__cmulu2wgp03s34crh5alb1xsq__sharing.png",
    "es": "/exercise-images/3b__cmulu2wgp03s34crh5alb1xsq__sharing.png"
  },
  "cmulu2whj03t24crhzrhrbzlv": {
    "en": "/exercise-images/3b__cmulu2whj03t24crhzrhrbzlv__sharing.png",
    "es": "/exercise-images/3b__cmulu2whj03t24crhzrhrbzlv__sharing.png"
  },
  "cmulu2whw03th4crhs9khz0nx": {
    "en": "/exercise-images/3b__cmulu2whw03th4crhs9khz0nx__sharing.png",
    "es": "/exercise-images/3b__cmulu2whw03th4crhs9khz0nx__sharing.png"
  },
  "cmulu2wij03u64crh94sese82": {
    "en": "/exercise-images/3b__cmulu2wij03u64crh94sese82__sharing.png",
    "es": "/exercise-images/3b__cmulu2wij03u64crh94sese82__sharing.png"
  },
  "cmulu2wj003uq4crhzgfbipnx": {
    "en": "/exercise-images/3b__cmulu2wj003uq4crhzgfbipnx__sharing.png",
    "es": "/exercise-images/3b__cmulu2wj003uq4crhzgfbipnx__sharing.png"
  },
  "cmulu2wja03v04crhba7dv6kz": {
    "en": "/exercise-images/3b__cmulu2wja03v04crhba7dv6kz__sharing.png",
    "es": "/exercise-images/3b__cmulu2wja03v04crhba7dv6kz__sharing.png"
  },
  "cmulu2wjj03va4crhuad5np2g": {
    "en": "/exercise-images/3b__cmulu2wjj03va4crhuad5np2g__sharing.png",
    "es": "/exercise-images/3b__cmulu2wjj03va4crhuad5np2g__sharing.png"
  },
  "cmulu2wjn03vf4crhntvpmibo": {
    "en": "/exercise-images/3b__cmulu2wjn03vf4crhntvpmibo__sharing.png",
    "es": "/exercise-images/3b__cmulu2wjn03vf4crhntvpmibo__sharing.png"
  },
  "cmulu2xeg04pa4crhpxr1ukmc": {
    "en": "/exercise-images/4b__cmulu2xeg04pa4crhpxr1ukmc__sequence.png",
    "es": "/exercise-images/4b__cmulu2xeg04pa4crhpxr1ukmc__sequence.png"
  },
  "cmulu2xep04pk4crhi6nbubtt": {
    "en": "/exercise-images/4b__cmulu2xep04pk4crhi6nbubtt__components.png",
    "es": "/exercise-images/4b__cmulu2xep04pk4crhi6nbubtt__components.png"
  },
  "cmulu2xex04pu4crhr4f2ow1u": {
    "en": "/exercise-images/4b__cmulu2xex04pu4crhr4f2ow1u__components.png",
    "es": "/exercise-images/4b__cmulu2xex04pu4crhr4f2ow1u__components.png"
  },
  "cmulu2xf104pz4crh0m50d7zm": {
    "en": "/exercise-images/4b__cmulu2xf104pz4crh0m50d7zm__sequence.png",
    "es": "/exercise-images/4b__cmulu2xf104pz4crh0m50d7zm__sequence.png"
  },
  "cmulu2xf904q94crh5xj2tuxk": {
    "en": "/exercise-images/4b__cmulu2xf904q94crh5xj2tuxk__components.png",
    "es": "/exercise-images/4b__cmulu2xf904q94crh5xj2tuxk__components.png"
  },
  "cmulu2xfn04qo4crh6bbbd63m": {
    "en": "/exercise-images/4b__cmulu2xfn04qo4crh6bbbd63m__sequence.png",
    "es": "/exercise-images/4b__cmulu2xfn04qo4crh6bbbd63m__sequence.png"
  },
  "cmulu2xfs04qt4crh141gou8e": {
    "en": "/exercise-images/4b__cmulu2xfs04qt4crh141gou8e__components.png",
    "es": "/exercise-images/4b__cmulu2xfs04qt4crh141gou8e__components.png"
  },
  "cmulu2xfv04qy4crhlh55wein": {
    "en": "/exercise-images/4b__cmulu2xfv04qy4crhlh55wein__sequence.png",
    "es": "/exercise-images/4b__cmulu2xfv04qy4crhlh55wein__sequence.png"
  },
  "cmulu2xgl04rd4crhcbc2po4p": {
    "en": "/exercise-images/4b__cmulu2xgl04rd4crhcbc2po4p__components.png",
    "es": "/exercise-images/4b__cmulu2xgl04rd4crhcbc2po4p__components.png"
  },
  "cmulu2xgv04rn4crhph8gehr0": {
    "en": "/exercise-images/4b__cmulu2xgv04rn4crhph8gehr0__sequence.png",
    "es": "/exercise-images/4b__cmulu2xgv04rn4crhph8gehr0__sequence.png"
  },
  "cmulu2xh304rx4crhzwlj5gd9": {
    "en": "/exercise-images/4b__cmulu2xh304rx4crhzwlj5gd9__sequence.png",
    "es": "/exercise-images/4b__cmulu2xh304rx4crhzwlj5gd9__sequence.png"
  },
  "cmulu2xhb04s74crh5eijdrip": {
    "en": "/exercise-images/4b__cmulu2xhb04s74crh5eijdrip__components.png",
    "es": "/exercise-images/4b__cmulu2xhb04s74crh5eijdrip__components.png"
  },
  "cmulu2xhg04sc4crhiqvt99po": {
    "en": "/exercise-images/4b__cmulu2xhg04sc4crhiqvt99po__sequence.png",
    "es": "/exercise-images/4b__cmulu2xhg04sc4crhiqvt99po__sequence.png"
  },
  "cmulu2xhq04sm4crhjzxo2e14": {
    "en": "/exercise-images/4b__cmulu2xhq04sm4crhjzxo2e14__components.png",
    "es": "/exercise-images/4b__cmulu2xhq04sm4crhjzxo2e14__components.png"
  },
  "cmulu2xi404t14crhd8pqr6iw": {
    "en": "/exercise-images/4b__cmulu2xi404t14crhd8pqr6iw__components.png",
    "es": "/exercise-images/4b__cmulu2xi404t14crhd8pqr6iw__components.png"
  },
  "cmulu2xiw04tb4crhs27q939s": {
    "en": "/exercise-images/4b__cmulu2xiw04tb4crhs27q939s__repeated_quantity.png",
    "es": "/exercise-images/4b__cmulu2xiw04tb4crhs27q939s__repeated_quantity.png"
  },
  "cmulu2xj804tq4crhzlc0ekou": {
    "en": "/exercise-images/4b__cmulu2xj804tq4crhzlc0ekou__repeated_quantity.png",
    "es": "/exercise-images/4b__cmulu2xj804tq4crhzlc0ekou__repeated_quantity.png"
  },
  "cmulu2xjk04u54crhe0k729xq": {
    "en": "/exercise-images/4b__cmulu2xjk04u54crhe0k729xq__repeated_quantity.png",
    "es": "/exercise-images/4b__cmulu2xjk04u54crhe0k729xq__repeated_quantity.png"
  },
  "cmulu2xju04uf4crh2ftqapjl": {
    "en": "/exercise-images/4b__cmulu2xju04uf4crh2ftqapjl__repeated_quantity.png",
    "es": "/exercise-images/4b__cmulu2xju04uf4crh2ftqapjl__repeated_quantity.png"
  },
  "cmulu2xkb04uz4crhn5uzgy8m": {
    "en": "/exercise-images/4b__cmulu2xkb04uz4crhn5uzgy8m__repeated_quantity.png",
    "es": "/exercise-images/4b__cmulu2xkb04uz4crhn5uzgy8m__repeated_quantity.png"
  },
  "cmulu2xko04ve4crhf3y47le7": {
    "en": "/exercise-images/4b__cmulu2xko04ve4crhf3y47le7__repeated_quantity.png",
    "es": "/exercise-images/4b__cmulu2xko04ve4crhf3y47le7__repeated_quantity.png"
  },
  "cmulu2xl604vy4crhiwk0xmx1": {
    "en": "/exercise-images/4b__cmulu2xl604vy4crhiwk0xmx1__repeated_quantity.png",
    "es": "/exercise-images/4b__cmulu2xl604vy4crhiwk0xmx1__repeated_quantity.png"
  },
  "cmulu2xle04w84crhg2qqs7r5": {
    "en": "/exercise-images/4b__cmulu2xle04w84crhg2qqs7r5__repeated_quantity.png",
    "es": "/exercise-images/4b__cmulu2xle04w84crhg2qqs7r5__repeated_quantity.png"
  },
  "cmulu2xlr04wn4crh83v33zll": {
    "en": "/exercise-images/4b__cmulu2xlr04wn4crh83v33zll__repeated_quantity.png",
    "es": "/exercise-images/4b__cmulu2xlr04wn4crh83v33zll__repeated_quantity.png"
  },
  "cmulu2xlw04ws4crhw7yepn7q": {
    "en": "/exercise-images/4b__cmulu2xlw04ws4crhw7yepn7q__repeated_quantity.png",
    "es": "/exercise-images/4b__cmulu2xlw04ws4crhw7yepn7q__repeated_quantity.png"
  },
  "cmulu2xm004wx4crh9yt4d6yl": {
    "en": "/exercise-images/4b__cmulu2xm004wx4crh9yt4d6yl__repeated_quantity.png",
    "es": "/exercise-images/4b__cmulu2xm004wx4crh9yt4d6yl__repeated_quantity.png"
  },
  "cmulu2xmc04xc4crh633y4y1o": {
    "en": "/exercise-images/4b__cmulu2xmc04xc4crh633y4y1o__repeated_quantity.png",
    "es": "/exercise-images/4b__cmulu2xmc04xc4crh633y4y1o__repeated_quantity.png"
  },
  "cmulu2xmq04xr4crh2wrezl7o": {
    "en": "/exercise-images/4b__cmulu2xmq04xr4crh2wrezl7o__repeated_quantity.png",
    "es": "/exercise-images/4b__cmulu2xmq04xr4crh2wrezl7o__repeated_quantity.png"
  },
  "cmulu2xnj04y64crhnobepfv9": {
    "en": "/exercise-images/4b__cmulu2xnj04y64crhnobepfv9__sharing.png",
    "es": "/exercise-images/4b__cmulu2xnj04y64crhnobepfv9__sharing.png"
  },
  "cmulu2xno04yb4crhs4i1gfmu": {
    "en": "/exercise-images/4b__cmulu2xno04yb4crhs4i1gfmu__sharing.png",
    "es": "/exercise-images/4b__cmulu2xno04yb4crhs4i1gfmu__sharing.png"
  },
  "cmulu2xns04yg4crh4ehzq28h": {
    "en": "/exercise-images/4b__cmulu2xns04yg4crh4ehzq28h__sharing.png",
    "es": "/exercise-images/4b__cmulu2xns04yg4crh4ehzq28h__sharing.png"
  },
  "cmulu2xny04yl4crh29xxmr53": {
    "en": "/exercise-images/4b__cmulu2xny04yl4crh29xxmr53__sharing.png",
    "es": "/exercise-images/4b__cmulu2xny04yl4crh29xxmr53__sharing.png"
  },
  "cmulu2xo704yv4crhoamjtwfd": {
    "en": "/exercise-images/4b__cmulu2xo704yv4crhoamjtwfd__sharing.png",
    "es": "/exercise-images/4b__cmulu2xo704yv4crhoamjtwfd__sharing.png"
  },
  "cmulu2xob04z04crh6prr5yg4": {
    "en": "/exercise-images/4b__cmulu2xob04z04crh6prr5yg4__sharing.png",
    "es": "/exercise-images/4b__cmulu2xob04z04crh6prr5yg4__sharing.png"
  },
  "cmulu2xol04za4crh62w5ykub": {
    "en": "/exercise-images/4b__cmulu2xol04za4crh62w5ykub__sharing.png",
    "es": "/exercise-images/4b__cmulu2xol04za4crh62w5ykub__sharing.png"
  },
  "cmulu2xoq04zf4crh11zb51s3": {
    "en": "/exercise-images/4b__cmulu2xoq04zf4crh11zb51s3__sharing.png",
    "es": "/exercise-images/4b__cmulu2xoq04zf4crh11zb51s3__sharing.png"
  },
  "cmulu2xox04zp4crhaf9zmtws": {
    "en": "/exercise-images/4b__cmulu2xox04zp4crhaf9zmtws__sharing.png",
    "es": "/exercise-images/4b__cmulu2xox04zp4crhaf9zmtws__sharing.png"
  },
  "cmulu2xp204zu4crhx4yikkne": {
    "en": "/exercise-images/4b__cmulu2xp204zu4crhx4yikkne__sharing.png",
    "es": "/exercise-images/4b__cmulu2xp204zu4crhx4yikkne__sharing.png"
  },
  "cmulu2xpa05044crh5zynr30e": {
    "en": "/exercise-images/4b__cmulu2xpa05044crh5zynr30e__sharing.png",
    "es": "/exercise-images/4b__cmulu2xpa05044crh5zynr30e__sharing.png"
  },
  "cmulu2xpe05094crhz47vyn61": {
    "en": "/exercise-images/4b__cmulu2xpe05094crhz47vyn61__sharing.png",
    "es": "/exercise-images/4b__cmulu2xpe05094crhz47vyn61__sharing.png"
  },
  "cmulu2xpo050j4crhr7wv32dt": {
    "en": "/exercise-images/4b__cmulu2xpo050j4crhr7wv32dt__sharing.png",
    "es": "/exercise-images/4b__cmulu2xpo050j4crhr7wv32dt__sharing.png"
  },
  "cmulu2xq0050y4crhgh9oxhfy": {
    "en": "/exercise-images/4b__cmulu2xq0050y4crhgh9oxhfy__sharing.png",
    "es": "/exercise-images/4b__cmulu2xq0050y4crhgh9oxhfy__sharing.png"
  },
  "cmulu2xq805184crhhxyspva4": {
    "en": "/exercise-images/4b__cmulu2xq805184crhhxyspva4__sharing.png",
    "es": "/exercise-images/4b__cmulu2xq805184crhhxyspva4__sharing.png"
  },
  "cmulu2xqd051d4crhaa7ofn2l": {
    "en": "/exercise-images/4b__cmulu2xqd051d4crhaa7ofn2l__sharing.png",
    "es": "/exercise-images/4b__cmulu2xqd051d4crhaa7ofn2l__sharing.png"
  },
  "cmulu2xqn051n4crhps5dcq6d": {
    "en": "/exercise-images/4b__cmulu2xqn051n4crhps5dcq6d__sharing.png",
    "es": "/exercise-images/4b__cmulu2xqn051n4crhps5dcq6d__sharing.png"
  },
  "cmulu2xqv051x4crhrigyx0m8": {
    "en": "/exercise-images/4b__cmulu2xqv051x4crhrigyx0m8__sharing.png",
    "es": "/exercise-images/4b__cmulu2xqv051x4crhrigyx0m8__sharing.png"
  },
  "cmulu2xr005224crhw9l1xvpw": {
    "en": "/exercise-images/4b__cmulu2xr005224crhw9l1xvpw__sharing.png",
    "es": "/exercise-images/4b__cmulu2xr005224crhw9l1xvpw__sharing.png"
  },
  "cmulu2xr8052c4crhw5fnuhiq": {
    "en": "/exercise-images/4b__cmulu2xr8052c4crhw5fnuhiq__sharing.png",
    "es": "/exercise-images/4b__cmulu2xr8052c4crhw5fnuhiq__sharing.png"
  },
  "cmulu2xrc052h4crhepr27zd0": {
    "en": "/exercise-images/4b__cmulu2xrc052h4crhepr27zd0__sharing.png",
    "es": "/exercise-images/4b__cmulu2xrc052h4crhepr27zd0__sharing.png"
  },
  "cmulu2xrm052r4crh3mmu9hc7": {
    "en": "/exercise-images/4b__cmulu2xrm052r4crh3mmu9hc7__sharing.png",
    "es": "/exercise-images/4b__cmulu2xrm052r4crh3mmu9hc7__sharing.png"
  },
  "cmulu2xrq052w4crh00ux99m0": {
    "en": "/exercise-images/4b__cmulu2xrq052w4crh00ux99m0__sharing.png",
    "es": "/exercise-images/4b__cmulu2xrq052w4crh00ux99m0__sharing.png"
  },
  "cmulu2xry05364crhhg5xy3kl": {
    "en": "/exercise-images/4b__cmulu2xry05364crhhg5xy3kl__sharing.png",
    "es": "/exercise-images/4b__cmulu2xry05364crhhg5xy3kl__sharing.png"
  },
  "cmulu2xs3053b4crh4gaml480": {
    "en": "/exercise-images/4b__cmulu2xs3053b4crh4gaml480__sharing.png",
    "es": "/exercise-images/4b__cmulu2xs3053b4crh4gaml480__sharing.png"
  },
  "cmulu2yia05sl4crh9zj5yl9q": {
    "en": "/exercise-images/5b__cmulu2yia05sl4crh9zj5yl9q__place_value.png",
    "es": "/exercise-images/5b__cmulu2yia05sl4crh9zj5yl9q__place_value.png"
  },
  "cmulu2yil05sv4crhb4nnm9n2": {
    "en": "/exercise-images/5b__cmulu2yil05sv4crhb4nnm9n2__place_value.png",
    "es": "/exercise-images/5b__cmulu2yil05sv4crhb4nnm9n2__place_value.png"
  },
  "cmulu2yio05t04crhuvxdk8dr": {
    "en": "/exercise-images/5b__cmulu2yio05t04crhuvxdk8dr__sharing.png",
    "es": "/exercise-images/5b__cmulu2yio05t04crhuvxdk8dr__sharing.png"
  },
  "cmulu2yj005tf4crhlf408r6r": {
    "en": "/exercise-images/5b__cmulu2yj005tf4crhlf408r6r__place_value.png",
    "es": "/exercise-images/5b__cmulu2yj005tf4crhlf408r6r__place_value.png"
  },
  "cmulu2yj905tp4crhaz61j8h6": {
    "en": "/exercise-images/5b__cmulu2yj905tp4crhaz61j8h6__place_value.png",
    "es": "/exercise-images/5b__cmulu2yj905tp4crhaz61j8h6__place_value.png"
  },
  "cmulu2yjf05tu4crhnak0ioxe": {
    "en": "/exercise-images/5b__cmulu2yjf05tu4crhnak0ioxe__place_value.png",
    "es": "/exercise-images/5b__cmulu2yjf05tu4crhnak0ioxe__place_value.png"
  },
  "cmulu2yjs05u94crhuhvwl1r4": {
    "en": "/exercise-images/5b__cmulu2yjs05u94crhuhvwl1r4__place_value.png",
    "es": "/exercise-images/5b__cmulu2yjs05u94crhuhvwl1r4__place_value.png"
  },
  "cmulu2yjx05ue4crhz0b00my9": {
    "en": "/exercise-images/5b__cmulu2yjx05ue4crhz0b00my9__sharing.png",
    "es": "/exercise-images/5b__cmulu2yjx05ue4crhz0b00my9__sharing.png"
  },
  "cmulu2yk405uo4crhj3lofq53": {
    "en": "/exercise-images/5b__cmulu2yk405uo4crhj3lofq53__place_value.png",
    "es": "/exercise-images/5b__cmulu2yk405uo4crhj3lofq53__place_value.png"
  },
  "cmulu2yk905ut4crhnosdl1wn": {
    "en": "/exercise-images/5b__cmulu2yk905ut4crhnosdl1wn__place_value.png",
    "es": "/exercise-images/5b__cmulu2yk905ut4crhnosdl1wn__place_value.png"
  },
  "cmulu2yl205v34crht8v1mrle": {
    "en": "/exercise-images/5b__cmulu2yl205v34crht8v1mrle__sharing.png",
    "es": "/exercise-images/5b__cmulu2yl205v34crht8v1mrle__sharing.png"
  },
  "cmulu2yl605v84crhqw16vaml": {
    "en": "/exercise-images/5b__cmulu2yl605v84crhqw16vaml__sharing.png",
    "es": "/exercise-images/5b__cmulu2yl605v84crhqw16vaml__sharing.png"
  },
  "cmulu2ylg05vi4crhzg2rbzrc": {
    "en": "/exercise-images/5b__cmulu2ylg05vi4crhzg2rbzrc__sharing.png",
    "es": "/exercise-images/5b__cmulu2ylg05vi4crhzg2rbzrc__sharing.png"
  },
  "cmulu2yll05vn4crhjxal57la": {
    "en": "/exercise-images/5b__cmulu2yll05vn4crhjxal57la__sharing.png",
    "es": "/exercise-images/5b__cmulu2yll05vn4crhjxal57la__sharing.png"
  },
  "cmulu2yls05vx4crhxe9jsvha": {
    "en": "/exercise-images/5b__cmulu2yls05vx4crhxe9jsvha__sharing.png",
    "es": "/exercise-images/5b__cmulu2yls05vx4crhxe9jsvha__sharing.png"
  },
  "cmulu2ylx05w24crhkv0lj230": {
    "en": "/exercise-images/5b__cmulu2ylx05w24crhkv0lj230__sharing.png",
    "es": "/exercise-images/5b__cmulu2ylx05w24crhkv0lj230__sharing.png"
  },
  "cmulu2ymb05wh4crh70kehgs2": {
    "en": "/exercise-images/5b__cmulu2ymb05wh4crh70kehgs2__sharing.png",
    "es": "/exercise-images/5b__cmulu2ymb05wh4crh70kehgs2__sharing.png"
  },
  "cmulu2ymk05wr4crhd339rqs5": {
    "en": "/exercise-images/5b__cmulu2ymk05wr4crhd339rqs5__sharing.png",
    "es": "/exercise-images/5b__cmulu2ymk05wr4crhd339rqs5__sharing.png"
  },
  "cmulu2ymp05ww4crhyk5ejkog": {
    "en": "/exercise-images/5b__cmulu2ymp05ww4crhyk5ejkog__sharing.png",
    "es": "/exercise-images/5b__cmulu2ymp05ww4crhyk5ejkog__sharing.png"
  },
  "cmulu2ymw05x64crhoftlju0i": {
    "en": "/exercise-images/5b__cmulu2ymw05x64crhoftlju0i__sharing.png",
    "es": "/exercise-images/5b__cmulu2ymw05x64crhoftlju0i__sharing.png"
  },
  "cmulu2yn105xb4crh9vdqhneg": {
    "en": "/exercise-images/5b__cmulu2yn105xb4crh9vdqhneg__sharing.png",
    "es": "/exercise-images/5b__cmulu2yn105xb4crh9vdqhneg__sharing.png"
  },
  "cmulu2ynn05y04crhl2cfuo1x": {
    "en": "/exercise-images/5b__cmulu2ynn05y04crhl2cfuo1x__sharing.png",
    "es": "/exercise-images/5b__cmulu2ynn05y04crhl2cfuo1x__sharing.png"
  },
  "cmulu2ynq05y54crhzkrl8k8n": {
    "en": "/exercise-images/5b__cmulu2ynq05y54crhzkrl8k8n__sharing.png",
    "es": "/exercise-images/5b__cmulu2ynq05y54crhzkrl8k8n__sharing.png"
  },
  "cmulu2ynv05ya4crh9gckjuks": {
    "en": "/exercise-images/5b__cmulu2ynv05ya4crh9gckjuks__sharing.png",
    "es": "/exercise-images/5b__cmulu2ynv05ya4crh9gckjuks__sharing.png"
  },
  "cmulu2yny05yf4crhluo2x8u0": {
    "en": "/exercise-images/5b__cmulu2yny05yf4crhluo2x8u0__sharing.png",
    "es": "/exercise-images/5b__cmulu2yny05yf4crhluo2x8u0__sharing.png"
  },
  "cmulu2yo805yp4crh25lz9x7l": {
    "en": "/exercise-images/5b__cmulu2yo805yp4crh25lz9x7l__sharing.png",
    "es": "/exercise-images/5b__cmulu2yo805yp4crh25lz9x7l__sharing.png"
  },
  "cmulu2yod05yu4crhscir9prt": {
    "en": "/exercise-images/5b__cmulu2yod05yu4crhscir9prt__sharing.png",
    "es": "/exercise-images/5b__cmulu2yod05yu4crhscir9prt__sharing.png"
  },
  "cmulu2yoy05zj4crhaf8wp5vk": {
    "en": "/exercise-images/5b__cmulu2yoy05zj4crhaf8wp5vk__sharing.png",
    "es": "/exercise-images/5b__cmulu2yoy05zj4crhaf8wp5vk__sharing.png"
  },
  "cmulu2ypb05zt4crhp66rn004": {
    "en": "/exercise-images/5b__cmulu2ypb05zt4crhp66rn004__sharing.png",
    "es": "/exercise-images/5b__cmulu2ypb05zt4crhp66rn004__sharing.png"
  },
  "cmulu2ypi05zy4crhdl98ekly": {
    "en": "/exercise-images/5b__cmulu2ypi05zy4crhdl98ekly__sharing.png",
    "es": "/exercise-images/5b__cmulu2ypi05zy4crhdl98ekly__sharing.png"
  },
  "cmulu2ypy06084crhusec2rqx": {
    "en": "/exercise-images/5b__cmulu2ypy06084crhusec2rqx__sharing.png",
    "es": "/exercise-images/5b__cmulu2ypy06084crhusec2rqx__sharing.png"
  },
  "cmulu2yq4060d4crh6bdjj7t8": {
    "en": "/exercise-images/5b__cmulu2yq4060d4crh6bdjj7t8__sharing.png",
    "es": "/exercise-images/5b__cmulu2yq4060d4crh6bdjj7t8__sharing.png"
  },
  "cmulu2yqd060n4crh8aoqix2i": {
    "en": "/exercise-images/5b__cmulu2yqd060n4crh8aoqix2i__sharing.png",
    "es": "/exercise-images/5b__cmulu2yqd060n4crh8aoqix2i__sharing.png"
  },
  "cmulu2yqg060s4crhk95lt9qz": {
    "en": "/exercise-images/5b__cmulu2yqg060s4crhk95lt9qz__sharing.png",
    "es": "/exercise-images/5b__cmulu2yqg060s4crhk95lt9qz__sharing.png"
  },
  "cmulu2zs8071v4crhopaq1ebo": {
    "en": "/exercise-images/6b__cmulu2zs8071v4crhopaq1ebo__barras.png",
    "es": "/exercise-images/6b__cmulu2zs8071v4crhopaq1ebo__barras.png"
  },
  "cmulu2zsc07204crhxn9gfwl7": {
    "en": "/exercise-images/6b__cmulu2zsc07204crhxn9gfwl7__barras.png",
    "es": "/exercise-images/6b__cmulu2zsc07204crhxn9gfwl7__barras.png"
  },
  "cmulu2zsh07254crhm99e0t9y": {
    "en": "/exercise-images/6b__cmulu2zsh07254crhm99e0t9y__barras.png",
    "es": "/exercise-images/6b__cmulu2zsh07254crhm99e0t9y__barras.png"
  },
  "cmulu2zsm072a4crhz7sczsab": {
    "en": "/exercise-images/6b__cmulu2zsm072a4crhz7sczsab__barras.png",
    "es": "/exercise-images/6b__cmulu2zsm072a4crhz7sczsab__barras.png"
  },
  "cmulu2zsr072f4crhke7y2h72": {
    "en": "/exercise-images/6b__cmulu2zsr072f4crhke7y2h72__barras.png",
    "es": "/exercise-images/6b__cmulu2zsr072f4crhke7y2h72__barras.png"
  },
  "cmulu2zsv072k4crhqzu74dnq": {
    "en": "/exercise-images/6b__cmulu2zsv072k4crhqzu74dnq__barras.png",
    "es": "/exercise-images/6b__cmulu2zsv072k4crhqzu74dnq__barras.png"
  },
  "cmulu2zsy072p4crhgzxsyhz0": {
    "en": "/exercise-images/6b__cmulu2zsy072p4crhgzxsyhz0__barras.png",
    "es": "/exercise-images/6b__cmulu2zsy072p4crhgzxsyhz0__barras.png"
  },
  "cmulu2zt5072u4crh53bt53mg": {
    "en": "/exercise-images/6b__cmulu2zt5072u4crh53bt53mg__barras.png",
    "es": "/exercise-images/6b__cmulu2zt5072u4crh53bt53mg__barras.png"
  },
  "cmulu2zt9072z4crh6j9unqdc": {
    "en": "/exercise-images/6b__cmulu2zt9072z4crh6j9unqdc__barras.png",
    "es": "/exercise-images/6b__cmulu2zt9072z4crh6j9unqdc__barras.png"
  },
  "cmulu2zth07394crhw6g9z7m1": {
    "en": "/exercise-images/6b__cmulu2zth07394crhw6g9z7m1__barras.png",
    "es": "/exercise-images/6b__cmulu2zth07394crhw6g9z7m1__barras.png"
  },
  "cmulu2ztq073j4crhvtb16q1u": {
    "en": "/exercise-images/6b__cmulu2ztq073j4crhvtb16q1u__barras.png",
    "es": "/exercise-images/6b__cmulu2ztq073j4crhvtb16q1u__barras.png"
  },
  "cmulu2ztv073o4crh5dz9nmvv": {
    "en": "/exercise-images/6b__cmulu2ztv073o4crh5dz9nmvv__barras.png",
    "es": "/exercise-images/6b__cmulu2ztv073o4crh5dz9nmvv__barras.png"
  },
  "cmulu2zu5073y4crhndo1uali": {
    "en": "/exercise-images/6b__cmulu2zu5073y4crhndo1uali__barras.png",
    "es": "/exercise-images/6b__cmulu2zu5073y4crhndo1uali__barras.png"
  },
  "cmulu2zu907434crhmqfqb8js": {
    "en": "/exercise-images/6b__cmulu2zu907434crhmqfqb8js__barras.png",
    "es": "/exercise-images/6b__cmulu2zu907434crhmqfqb8js__barras.png"
  },
  "cmulu2zuc07484crhxfppgkjb": {
    "en": "/exercise-images/6b__cmulu2zuc07484crhxfppgkjb__barras.png",
    "es": "/exercise-images/6b__cmulu2zuc07484crhxfppgkjb__barras.png"
  },
  "cmulu2zuh074d4crhc0qpk19x": {
    "en": "/exercise-images/6b__cmulu2zuh074d4crhc0qpk19x__comida.png",
    "es": "/exercise-images/6b__cmulu2zuh074d4crhc0qpk19x__comida.png"
  },
  "cmulu2zul074i4crhom41mrjl": {
    "en": "/exercise-images/6b__cmulu2zul074i4crhom41mrjl__comida.png",
    "es": "/exercise-images/6b__cmulu2zul074i4crhom41mrjl__comida.png"
  },
  "cmulu2zuq074n4crhbr05swkq": {
    "en": "/exercise-images/6b__cmulu2zuq074n4crhbr05swkq__barras.png",
    "es": "/exercise-images/6b__cmulu2zuq074n4crhbr05swkq__barras.png"
  },
  "cmulu2zuu074s4crha31jvqps": {
    "en": "/exercise-images/6b__cmulu2zuu074s4crha31jvqps__barras.png",
    "es": "/exercise-images/6b__cmulu2zuu074s4crha31jvqps__barras.png"
  },
  "cmulu2zuy074x4crhqrj18l51": {
    "en": "/exercise-images/6b__cmulu2zuy074x4crhqrj18l51__barras.png",
    "es": "/exercise-images/6b__cmulu2zuy074x4crhqrj18l51__barras.png"
  },
  "cmulu2zv407524crhoxpjzgnn": {
    "en": "/exercise-images/6b__cmulu2zv407524crhoxpjzgnn__barras.png",
    "es": "/exercise-images/6b__cmulu2zv407524crhoxpjzgnn__barras.png"
  },
  "cmulu2zv807574crhwl5aqygt": {
    "en": "/exercise-images/6b__cmulu2zv807574crhwl5aqygt__barras.png",
    "es": "/exercise-images/6b__cmulu2zv807574crhwl5aqygt__barras.png"
  },
  "cmulu2zvc075c4crhlaaszzkx": {
    "en": "/exercise-images/6b__cmulu2zvc075c4crhlaaszzkx__comida.png",
    "es": "/exercise-images/6b__cmulu2zvc075c4crhlaaszzkx__comida.png"
  },
  "cmulu2zvg075h4crhr3taz8w9": {
    "en": "/exercise-images/6b__cmulu2zvg075h4crhr3taz8w9__barras.png",
    "es": "/exercise-images/6b__cmulu2zvg075h4crhr3taz8w9__barras.png"
  },
  "cmulu2zvl075m4crh3emwzxga": {
    "en": "/exercise-images/6b__cmulu2zvl075m4crh3emwzxga__barras.png",
    "es": "/exercise-images/6b__cmulu2zvl075m4crh3emwzxga__barras.png"
  },
  "cmulu2zvp075r4crh6a2urtzw": {
    "en": "/exercise-images/6b__cmulu2zvp075r4crh6a2urtzw__barras.png",
    "es": "/exercise-images/6b__cmulu2zvp075r4crh6a2urtzw__barras.png"
  },
  "cmulu2zvu075w4crhpkn9c0e5": {
    "en": "/exercise-images/6b__cmulu2zvu075w4crhpkn9c0e5__barras.png",
    "es": "/exercise-images/6b__cmulu2zvu075w4crhpkn9c0e5__barras.png"
  },
  "cmulu2zvy07614crh9lgz0t4m": {
    "en": "/exercise-images/6b__cmulu2zvy07614crh9lgz0t4m__barras.png",
    "es": "/exercise-images/6b__cmulu2zvy07614crh9lgz0t4m__barras.png"
  },
  "cmulu2zw407664crheei1pshf": {
    "en": "/exercise-images/6b__cmulu2zw407664crheei1pshf__barras.png",
    "es": "/exercise-images/6b__cmulu2zw407664crheei1pshf__barras.png"
  },
  "cmulu2zw8076b4crhd2zq2b21": {
    "en": "/exercise-images/6b__cmulu2zw8076b4crhd2zq2b21__barras.png",
    "es": "/exercise-images/6b__cmulu2zw8076b4crhd2zq2b21__barras.png"
  },
  "cmulu2zwh076l4crhpal46huk": {
    "en": "/exercise-images/6b__cmulu2zwh076l4crhpal46huk__barras.png",
    "es": "/exercise-images/6b__cmulu2zwh076l4crhpal46huk__barras.png"
  },
  "cmulu2zwl076q4crhxs5yl6ml": {
    "en": "/exercise-images/6b__cmulu2zwl076q4crhxs5yl6ml__barras.png",
    "es": "/exercise-images/6b__cmulu2zwl076q4crhxs5yl6ml__barras.png"
  },
  "cmulu2zwr076v4crhztrfc0vz": {
    "en": "/exercise-images/6b__cmulu2zwr076v4crhztrfc0vz__barras.png",
    "es": "/exercise-images/6b__cmulu2zwr076v4crhztrfc0vz__barras.png"
  },
  "cmulu2zwu07704crhc3csc53k": {
    "en": "/exercise-images/6b__cmulu2zwu07704crhc3csc53k__barras.png",
    "es": "/exercise-images/6b__cmulu2zwu07704crhc3csc53k__barras.png"
  },
  "cmulu2zwz07754crhpboawhc0": {
    "en": "/exercise-images/6b__cmulu2zwz07754crhpboawhc0__barras.png",
    "es": "/exercise-images/6b__cmulu2zwz07754crhpboawhc0__barras.png"
  },
  "cmulu2zx5077a4crhaynz29i2": {
    "en": "/exercise-images/6b__cmulu2zx5077a4crhaynz29i2__barras.png",
    "es": "/exercise-images/6b__cmulu2zx5077a4crhaynz29i2__barras.png"
  },
  "cmulu2zxe077k4crhex636s4f": {
    "en": "/exercise-images/6b__cmulu2zxe077k4crhex636s4f__barras.png",
    "es": "/exercise-images/6b__cmulu2zxe077k4crhex636s4f__barras.png"
  },
  "cmulu2zxj077p4crhebnpznx3": {
    "en": "/exercise-images/6b__cmulu2zxj077p4crhebnpznx3__barras.png",
    "es": "/exercise-images/6b__cmulu2zxj077p4crhebnpznx3__barras.png"
  }
};

export function matchesLearningSource(id: string | undefined, image: ExercisePublic['image']): boolean {
  if (id === undefined) return false;
  const expected = sources[id] ?? reviewedFractionStories[id]?.imageSrc;
  if (!expected) return true;
  return Boolean(image && 'src' in image && image.src.es === expected.es && image.src.en === expected.en);
}
