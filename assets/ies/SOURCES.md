# IES files: where they come from

All six files are from the maker's own site, iGuzzini illuminazione S.p.A. They were downloaded on 2026-12-31 without a login and are saved unchanged (compared byte by byte with the downloads).

Each file starts with `IESNA:LM-63-2002` and was parsed: TILT=NONE, 1 lamp, lumens -1 (absolute photometry), multiplier 1, 181 vertical angles from 0 to 180 degrees, type C, metres. The candela count is complete. The lumens that I integrated from the curve match the number in the header.

| File | Product (catalogue no.) | Light | W | Lumens | Peak candela | Beam 50 % / field 10 % | Angles V x H | File dated | Links |
|---|---|---|---|---|---|---|---|---|---|
| `downlight_29deg_3000k.ies` | Laser Evo recessed 75 mm, Cone, Medium 29 (LSEVO-AAH44A) | 3000 K, CRI 90 | 12 | 1232.8 | 4570 at 0 deg | 28.8 / 51.3 deg | 181 x 1 | 29/10/2025 | [page](https://www.iguzzini.com/en/productconfig/lsevo-aah44a/), [file](https://app-ig-pmx-prd-01-a2duemaxfyc6g8fm.westeurope-01.azurewebsites.net/api/v1/Assets/ExportIes?CodiceRif=LSEVO-RE-CO-F-x-9030-RM01-DS-I-75-2-xx-xx04-xx&configId=LSEVO-AAH44A&desc=H4sIAAAAAAAEAE3NwQrCMAwG4FfJC0xqh0yPOhWK8zIPnmMbZSxtoe3Exzf15OHn_0ICGTBTgtM7QgMjWcqZnLCPgaTO06cOo9kp6VYpdfndPZlsiUl8rSE3LV5w3A-m0QITCr0SsrDbgK-7njFnMEZ4KxgcJgchgsUH108HRjv_9VrfJa1ebdl_AVOiuySkAAAA&disp=att) |
| `downlight_60deg_3000k.ies` | Laser Evo recessed 75 mm, Cone, Wide Flood 60 (LSEVO-AAH6GG) | 3000 K, CRI 90 | 12 | 1237.0 | 1489 at 12 to 13 deg, 1416 at 0 deg | 59.9 / 71.4 deg | 181 x 1 | 29/10/2025 | [page](https://www.iguzzini.com/en/productconfig/lsevo-aah6gg/), [file](https://app-ig-pmx-prd-01-a2duemaxfyc6g8fm.westeurope-01.azurewebsites.net/api/v1/Assets/ExportIes?CodiceRif=LSEVO-RE-CO-F-x-9030-RF02-DS-I-75-2-xx-xx04-xx&configId=LSEVO-AAH6GG&desc=H4sIAAAAAAAEAE2NzwrCMAyHXyUvMKkbKjv6r1DcaR52jm2UsayBtoiPb-rJQ_J9gSS_ATMluL4FGhjJU84UVM8SSWHnTx1G1xtlZ4y5_faeTL5IUp9sbXMgsCxSTy_HwTWtiouFXglZ9bCDda2fGHMG51TvBWPAFCAKeHxwjTsx-uWP23bS6vabntcv2ievq6kAAAA&disp=att) |
| `wallwasher_3000k.ies` | Laser Evo recessed 96 mm, Wall Washer (LSEVO-AAKJJA) | 3000 K, CRI 90 | 17.7 | 1165.8 | 806.1 at C5, 16 deg, 678.6 at 0 deg | one-sided: 58.9 deg to the wall side, 12.2 deg to the room side; 63.3 deg along the wall / field 123.1 and 130.0 deg | 181 x 37 (0 to 180) | 20/3/2026 | [page](https://www.iguzzini.com/en/productconfig/lsevo-aakjja/), [file](https://app-ig-pmx-prd-01-a2duemaxfyc6g8fm.westeurope-01.azurewebsites.net/api/v1/Assets/ExportIes?CodiceRif=LSEVO-RE-FR-W-x-9030-RW01-DS-I-96-2-xx-xx04-xx&configId=LSEVO-AAKJJA&desc=H4sIAAAAAAAEAGWNywoCMQxFfyU_0KFVnHGWPqE4q3HRdexEBdMW2uL3m7oS3OQcyE3uhIUynN4JFMzkqRRaRM8ZAwkdMssoTwkpOMx21MK11vryPbgz-Zrazrm_-HE3WbUSsbHSIyOLjj2E0F4xlgLWil4rxgXzAjGBxxu33j2jf_3QDN3gwJh-0205fAAHQNb8tQAAAA&disp=att) |
| `linear_recessed_opal_3000k.ies` | iN60 Evo System Opal, recessed, 2384 mm (RU11 + RU45 + RV12) | 3000 K, CRI 90 | 32.9 | 3295.4 | 1342.1 at 1 deg | 97.1 x 101.7 / 154.8 x 156.7 deg | 181 x 19 (0 to 90) | 22/03/2024 | [page](https://www.iguzzini.com/en/ru11/), [file](https://www.iguzzini.com/globalassets/shared-photometric-media/r/u/1/ru11/145144/rv12_ru11_ru45_i53j.ies) |
| `linear_recessed_mmo_3000k.ies` | iN60 Evo, recessed, MMO louvre UGR<19, 2384 mm (RU34 + 669C) | 3000 K, CRI 80 | 55.1 | 6964.9 | 4084.2 at C40, 26 deg, 4002.9 at 0 deg | 83.7 x 82.6 / 105.5 x 106.2 deg | 181 x 19 (0 to 90) | 15/05/2025 | [page](https://www.iguzzini.com/ru34/), [file](https://www.iguzzini.com/globalassets/shared-photometric-media/r/u/3/ru34/147322/669c-12_ru34_m16e.ies) |
| `pendant_direct_indirect_4000k.ies` | iN60 Evo Stand-alone, MMO up/down pendant, 2400 mm (RZ46) | 4000 K, CRI 90 | 60.3 | 7846.8 (5065.6 down, 2781.2 up) | 3682.3 down at C45, 25 deg; 1040.6 up at C0, 125 deg | down: 72.1 x 71.5 / 99.9 x 101.4 deg | 181 x 19 (0 to 90) | 22/03/2024 | [page](https://www.iguzzini.com/en/rz46/), [file](https://www.iguzzini.com/globalassets/shared-product-media/r/z/4/rz46_j70d.ies) |

On the product pages the files are under "Photometric data", button "IES download".

## Points to know when using them

- **Which way the wall washer points.** The wide side of the curve is C0 (671 cd at 40 deg, against 76 cd on the C180 side), so I take C0 as the wall side. The file does not say so in words. In the Cycles source shipped with Blender 5.3 (`kernel/svm/ies.h`) C0 is the lamp's local -Y, C90 is -X, C180 is +Y and straight down is -Z. So local -Y should face the wall. I read this in the source and have not rendered it: test with one lamp first.
- **Linear files.** The header gives 2.379 m as width and 0.057 m as length, so the long axis lies along C90 to C270. In Cycles that is the lamp's local X.
- **One file is one whole module** of about 2.4 m. For shorter lamps scale the lumens by length (opal: about 1383 lm per metre).
- **Small differences inside the maker's own headers.** The opal file's text names a light plate of 1196 mm, 17 W and 1679 lm; the header is for the 2384 mm module. The MMO file's text says 54.7 W and 6894 lm; its header says 55.1 W and 6965 lm. The numbers above are the header values.
- **Scale from candela to Blender watts** was not checked.

## Permission

The maker offers the files for free download without a login. I found no licence text for them on the product pages, on the downloads page or in the footer (only "All rights reserved"). Use them to calculate light in Blender. Do not put the raw files into the published website.

A seventh file, for a slim pendant from another maker (Focal Point Seem 1), was checked and left out: the maker's [terms](https://www.focalpointlights.com/terms-use) allow downloads only for personal, non-commercial use.

## Checksums (SHA-256)

```
d00c126e54b93eb182098080377530816bc9ba2c551f496352584b4cd3936cdc  downlight_29deg_3000k.ies
9a31e384abd9aec0d18d62efa74660ce8848cd084fe99741e5b8506f41840acf  downlight_60deg_3000k.ies
9bc33e394278539971711104f3d7e37d2ee5d62ecbc5cc390ae8452c382cc8b8  wallwasher_3000k.ies
3c581bae7d8075d7385c5d779e538cf0b3beede2a0f4d91308377bcfa1f9da1e  linear_recessed_opal_3000k.ies
d8a5f1d542e432b80ccd8581f65f4a118e6007ff80d7099aa386705a0fbcc9da  linear_recessed_mmo_3000k.ies
3fb08db2f9f55454646fc8aff2bd7b60d8c6ba18dc4ee53ebf411328dd217e01  pendant_direct_indirect_4000k.ies
```
