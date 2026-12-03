"use strict";

const stops = [
  {"name":"St. Moritz","title":"St. Moritz","zh":"圣莫里茨","code":"CH","country":"Switzerland","region":"Europe","regionZh":"欧洲","town":"St. Moritz","district":"St. Moritz, Switzerland","lat":46.4908,"lon":9.8355,"photo":"assets/travel/st-moritz-snow-portrait.webp","photoWidth":1440,"photoHeight":810,"preview":"data:image/webp;base64,UklGRmABAABXRUJQVlA4IFQBAACQCACdASo4ACAAPvFmqU6ppaQiM/maqTAeCWMApd/pve6aUKSFIekSm+1m9hfwf2x7iGcBKkSAWNauj/EKBRN54JKjU1/LQL15aNKBIADKAAyBS/vbFS1sBIC12T+rplrEP/+kPNTxjB2y2WNE26z5E3Hb8YUU940s2ZB0QNZiMgPf0j/FrqKZYmcyIp3swhlVPMwjKafwPGpLfwWKeOO8a+QUYkYVqumERFgO3Os5oCQuVaM9Dam5fb1BLOExWoz8QV4qk4Fji0Dhahx+TG6/3Tqu0iBQV5rAMR/E1MGJqO8MGzm1/oaTjPs3MrHqEVwBdH2/+tvSh1Zdmip2MoOfCW9h0WH88MhuJ3peEgr6eMib4P5K3Qj66YNdUV0wWdYdot99wRzwIH206RhhewRyyXx14aJ6dYys8kMs6n+PTa8AnHSkNVu1YmULQXZjnvVvgAAA","photoAlt":"A portrait in a white winter coat on a sunlit, snowy slope in St. Moritz."},
  {"name":"Jungfrau","title":"Jungfrau","zh":"少女峰","code":"CH","country":"Switzerland","region":"Europe","regionZh":"欧洲","town":"Jungfrau","district":"Jungfrau, Switzerland","lat":46.5367,"lon":7.9626,"photo":"assets/travel/jungfrau.webp","photoWidth":1400,"photoHeight":1050,"preview":"data:image/webp;base64,UklGRgYCAABXRUJQVlA4IPoBAADQCQCdASo4ACoAPv1uslQrJaQoqBVaqWAfiWIAv/AKxcVuZFm1isKDYSU0wO+yNtPtFwbajVyYhEOOUupoeJ+b/AJuIBAcq/6l75iznisj2tMP/k3jJAAA/uLad6lzvRNt60Khd+3V/+CC/EHxWKqQf3v43+rXsLiRReMwg8jAMLCxp5VWCRNhalchlPsrMQ58YZXUis4DobNRVXJuZYpU2kJgcVA6k7p6BkbbpT0mfXa4TKn+ZeIfZzVu8co6c1ByoySalYFv3QRfqXJ60aJTix7hdo9k4qGu2wq8BetSriQNrXDhXBuQqtxBhBJ9kVQQzINZOc0xZX0Dw24yCXbNY2CwzLDPoumpIeuFcdigpV+gmu+2QjNW1tTxEns51xpPNB4DpZptkJT62g5soWKhUvGLjcWa+veBqJ85cAzsTwR+Tj2DVTXgwzP4Ea6UsQVoSCnNomWN/GH5M2ZjQynKNBD1nVoq5zrNIp77l3cs/w9MfnoSmL/VRoNi0FGS4NENtXBcU51eC6gC1Oljrw3pIr8EzbD5/jDlWiFBtv6nAZVdbXW8r78LGyMRIv1xuGMY4i7nHj5EvnhpdqM/1b9SW8xeT6toxMqHD4WQkp568UAeAJOf41XXgvjpJp/l67L6b/BzsBW0EJuI9ZJwqD9tgg/Qx4UItGoIAA==","photoAlt":"A glacier stretches between snowy peaks below a building on the mountainside."},
  {"name":"Geneva","title":"Geneva","zh":"日内瓦","code":"CH","country":"Switzerland","region":"Europe","regionZh":"欧洲","town":"Geneva","district":"Geneva, Switzerland","lat":46.2044,"lon":6.1432,"photo":"assets/travel/geneva.webp","photoWidth":1400,"photoHeight":1050,"preview":"data:image/webp;base64,UklGRvgAAABXRUJQVlA4IOwAAABQCACdASo4ACoAPuVgpE6pJiOiN/cdUSAciWUAzrAWbT+KhqibZILhy+Rqzt1BldA3lpj/uQDat0uZUTL1FgmbF0CYY3urzcG/xcAA/sL5g+kYn584MtUrfvcsSmWE4M2PPosBjxt5X9xPcb9jYr1c4GukXVOlM1klWy5JDKeuCoMNgZ5aLWjeUKhnRVuap1kTZTVWMO+wUh9twL9SBFb/2VKrmODrZ1OBrUGTtVQFuLuMVZWzk+WmjsUucdsz1Bkwjid6tiiVM+rUb40l/+CFOu3hTa9uSx+q7rUQs0nlgqvR2G8l5R3GopbAAA==","photoAlt":"The Jet d’Eau rises above Lake Geneva, with the waterfront behind it."},
  {"name":"St. Gallen","title":"St. Gallen","zh":"圣加仑","code":"CH","country":"Switzerland","region":"Europe","regionZh":"欧洲","town":"St. Gallen","district":"St. Gallen, Switzerland","lat":47.4245,"lon":9.3767,"photo":"assets/travel/st-gallen.webp","photoWidth":1400,"photoHeight":1050,"preview":"data:image/webp;base64,UklGRkABAABXRUJQVlA4IDQBAABQCQCdASo4ACoAPv1urE6rJqQiMBVcAWAfiUAX7YrJLe704w/ENH7l1Oiwv8V3ROgjgXnUwN1tWoF/mNh7yz9G7dJAC0+OJvTQDHWX1IDJL4CwAAD+8BZCRS/SySnrUol0yeFZNY4HL7pvKsNvYjnlx3NOXlmpIjqeYsPSVZhB3PZZ83XXrifaOsTuWTHCBILwgmWj1Y/pR/pYvAFR/Zcu2sq4hJsAb2jN9IQ3Xv9kYbeotKMmiNvLEE5HHL9ot/jwyqW7IHmIq0sBg5nCP1pcZ8Z3S98cwyFbFQXbMJlqJuCrYcaNuuO7UFISZsuPkR/lIOEODbfhqrwQOMbdHvRHiQeA0KYVHpvSVK60z0YlFqlJ4CAXrbMJeGZmy3edb28fxAfRaXjdjQa5XDVz20tCrRQAAA==","photoAlt":"A Swiss flag flies beside a wooden hut on a cliff above a green valley."},
  {"name":"Florence","title":"Florence","zh":"佛罗伦萨","code":"IT","country":"Italy","region":"Europe","regionZh":"欧洲","town":"Florence","district":"Florence, Italy","lat":43.7696,"lon":11.2558,"photo":"assets/travel/florence.webp","photoWidth":1170,"photoHeight":647,"preview":"data:image/webp;base64,UklGRj4BAABXRUJQVlA4IDIBAAAQCQCdASo4AB8APuVao06pJSMiN/qsASAciWMAv/Ouc+oIur30OFiqP+HeK4CXg1cB6KOFK9yT8+Lq/XzkYvhRb5UP/LFEy4sC6mMRGtszagAA/jChoXQzO9dd4AK7Xf274WhIOeUXio0qE0xTHvY6mse5QA+3ROn9yhBU7ChRFeXcMSjqm6BtjlC4AzkH944MdU81CQLm2MEClR6BRSqLhvPClwTyBhVeAB83dhYvaqXOVUjr1Gr6zdqE3c66DCz7Ai4eZyOQNVBHo0lv9eB2+EXHAHTlKqGNN7mtkG9qr64yPxaAagdexb7Q1ORBd74l0f0dkYSI3iiCb8wKwaNLAuS8hwbba/H8qWwjScJ7kAUSEmhwND1Uqc5exuQsCcBHaKmc/J2JM8N3HqQGQgDaAAA=","photoAlt":"An upward view of the carved marble façade of Florence Cathedral and its bell tower."},
  {"name":"Rome","title":"Rome","zh":"罗马","code":"IT","country":"Italy","region":"Europe","regionZh":"欧洲","town":"Rome","district":"Rome, Italy","lat":41.9028,"lon":12.4964,"photo":"assets/travel/rome.webp","photoWidth":1400,"photoHeight":933,"preview":"data:image/webp;base64,UklGRqYBAABXRUJQVlA4IJoBAADwCgCdASo4ACUAPv1wqFArJqOisBVaqWAfiWUAxzb1qAl+pCkUhZyvtteQ9feSRzWtkjdaE0+AD8FVf/MkW6m3s5VILoQVzGEiSYojHKdaBpbO8fFVnXmR2QGueRkypYAA/uSewoxvxMwvYlVc8L6aRHbHfb7KskLz8lT0rgMkFKrCxmnUMO6zAiSASxiAryE5NNSEg0mZg3NC2mAZSNS+139UhMxEant7up93jsGuDMbfdw+CZmyq18P/2Fu+DmtapEN1xURjNE2/P3xqRTw+qSQf7N+tFZ00WQA0A+FA+bUCbOAQE4WcsmgKLBta1CUeERQI8086+zEVlBWEDRUiOWvo8+UgWEmAvx7XVokW5dgUBmXRG56LtGklGM98Cge1Ti3K+ptBKGkdG6Yi964qin0JAwWGMghOqQBOelhzcDG3h5tP266C2GOeko1nE80rBOYiMIaPdW38HPW03zc7+dk5Q2MdFnyjTXPCxh58KxMePXocArEU2mqL2wTJdaK9hiYj7CsuQYybBOY0djOQLoqKbRCxKgAAAA==","photoAlt":"Raphael’s The School of Athens fills an arch beneath a painted ceiling."},
  {"name":"Venice","title":"Venice","zh":"威尼斯","code":"IT","country":"Italy","region":"Europe","regionZh":"欧洲","town":"Venice","district":"Venice, Italy","lat":45.4408,"lon":12.3155,"photo":"assets/travel/venice.webp","photoWidth":1400,"photoHeight":933,"preview":"data:image/webp;base64,UklGRmYBAABXRUJQVlA4IFoBAAAwCQCdASo4ACUAPv1orFGrJSOiqrgM+WAfiUAYdAMHDkVfBbWsznP4J7zgOCgBi85l+mmhB9p0f2TQsr0eUfNpcuSMfUJ7CwCtk5k2L50fzsIAAP7vGOS8ARRLzaPB4mOKLMXErRdvlIWKQHSE8mwOtZL4gg547o01n+mtFzc4lpBmpd+kMRSgYwfV4HX2HCi7eXC6FlidZpn1g4LLOO5NTxOk6yc0PHbrbFREdVBgVzGyx4G4V2Cavt/tcat5WKzbIW3cBRd14LJ2cQUL3MqBURjpdlk4U5Pdtng5I3WxikFGos8NNtDM0HDjFSUp3dGDxOXPOBBTv7SlcTfEAh7Oq5Jh01FKlxYgNqPlIZQQLEF4gidOgnZj/EOQVX78C9OYPZr1Mh44w6Nhnc25NWqvHUhiN1soZLUVQPwipeaK6yVzN+YBJeITWvdCT5E98QEUAO20xsBHAAAA","photoAlt":"Boats follow the curve of the Grand Canal past waterfront houses and red awnings."},
  {"name":"Vienna","title":"Vienna","zh":"维也纳","code":"AT","country":"Austria","region":"Europe","regionZh":"欧洲","town":"Vienna","district":"Vienna, Austria","lat":48.2082,"lon":16.3738,"photo":"assets/travel/vienna.webp","photoWidth":1080,"photoHeight":1080,"preview":"data:image/webp;base64,UklGRhIDAABXRUJQVlA4IAYDAADwDgCdASo4ADgAPv1qsFCrJaSirBqqaWAfiUAXFAsZh7bVZsjdmup36y4OEWn1aRHwbZCKveiROFCIogwHfwRUrzh3T2xhuTFRut2153Sp45dzz5IHJufoosyKkLSjq5ecYKyA1y8RwzrQbBSaxpUxgrsSocygL5RBQc0iI5BUAAD+uemQSIQMBuX/Jx6ljo38jNhAMQVIg+fSAWK+KNWH8MUEXMHN+kyllLhh53bvtjYg9LzmAYCtj2C5YQYaheLc2o+Ae/TeMQ63JtAPsqZXa7gay9u0d6PiJpVbAiZgR0hG7wDsfLGNn4Z10MNlcP5dbklbftxUkqiJhQ1yzu0oCaonaN7UNxwKwKIWT/uIv5GbzePanaw8uMPG36jrS6ZPf1z7jyvxFxA0aIFcVROF2xJ5G73/1UwXCbdqgkb2kbqzdF/jnnDClrk7FKzCLSoSvKbH7ixLeOJNdMz5lhAxZFLGQS8Bev9V38UsaRAVY2VHoI1ldsd/HI0e7hu5C5ZQYvJ0sNBACLgHtVA/QJ5HBFsA2Z7LPmrr9g7hRGrWlSy1YJzF5O6G5UIJCbZKgYyFdnXUCu2NFZBOZdV0vhkAG9Mb3yHzfgKn9RcjKdmmgxQARWuMaBbIQhIcPPsN5yyja7C3Jai9cF5O13c4JIglR9ymlwpMBNUK3mUtxqynq2S2stjMFZEw0FEI6PLyO7snzYykGanacEZYiJZIFDeKDq5/1j3gGUUswDy0vhxEGuslSvumRfKTa6mstSPzQCwwyN3ik6ClwTTdVTDhUQCaFKkp+Aw+cSNx1rF3QYEivyTlN29SOkJpVy5dkbH4a2D8x3fN25BU5cMkG0bzgrvkKaYfoThZ4bS7kAJG3jsJ97105kYANBUYRkdekjGBDF/sGmou/+QTMvybjANEt7tva+iIi3gFNpO82FF2ofxHbJJFuyLLS1ou8MMtkfRCr+fIOzmoM31dLiMdFf0NyD2q4vkg5RSG3yAeaGfSC87XhfEkBon+KMWnMd0Ea5AXAViUuC5HAAA=","photoAlt":"Orchestral musicians stand beneath the chandeliers of Vienna’s Golden Hall."},
  {"name":"Budapest","title":"Budapest","zh":"布达佩斯","code":"HU","country":"Hungary","region":"Europe","regionZh":"欧洲","town":"Budapest","district":"Budapest, Hungary","lat":47.4979,"lon":19.0402,"photo":"assets/travel/budapest.webp","photoWidth":1400,"photoHeight":1050,"preview":"data:image/webp;base64,UklGRqYBAABXRUJQVlA4IJoBAADQCQCdASo4ACoAPvVmqk6qpaQiNVQMAVAeiWUAxkJsgkNM3eaPa4PwUkHTYo3y5/EaGe07oG5tl1WWSdrLUZAIkXcG+rNIBa8UZd9zNdAGH1nyDNLZtgAA/thrIA+hjnoYeMVL08zsF7wQ7wY1wIL50JTgvJZvr7iIZADsl2njX7jNP/x4fSsT/14XS6fwwBykvEeB3O+8r8hLmBzKqdizdT3cddmnUFAVATf41ttSwYwcX8QAq2YORmojwbxnX8IeAcWYDQvLlKL/Bv/u88LOkH4sr74MlqoiE6/Fyh2uIBXZ6r5pqyHdiWmBUtHpkgOjfOLuOIcGEKvVZt/4yEQw1qYFvEBpZFLg2tlmBR1DGcZgKOZascpToRaRb/WumgI54lzMcQB7T91FVL4+GTOdBKNlo22E9Bno3xg2GOHbW6RbGdtbJgfW+kfNssE9EyXb+V6tN5n2HIZXsQ79OkPwdT9VntYDE6niANlP7SX4jK6W9VgvEjx/atCrHlY3ggO61XmTTnS1dYSHaCybWaaukYukmBlEIAAAAA==","photoAlt":"The green ironwork of Liberty Bridge frames a view toward the riverbank."},
  {"name":"Nice","title":"Nice","zh":"尼斯","code":"FR","country":"France","region":"Europe","regionZh":"欧洲","town":"Nice","district":"Nice, France","lat":43.7102,"lon":7.262,"photo":"assets/travel/nice.webp","photoWidth":1400,"photoHeight":933,"preview":"data:image/webp;base64,UklGRmQBAABXRUJQVlA4IFgBAACQCgCdASo4ACUAPv10rE+rJ6QiLVZraWAfiWIAw2gFg/V+XxOt2oHPHRbAv4L8EFqoS4zII1GHHNyd2fZBTgm6h9OK7FFwnGc2iOFe9OFR8/fb0kwdEw6vB5UM3wAA/rF0Fcgff2hmwMSR1SQJgcmYabF8Yyy2Vkr2e5YXXUC4Mv4t318Hwyo4KtzjYbLIdad0Prk3OpTU88q8AUjNkdUKg3zsZc7lJZkiarEW4Tj8/61rT+7aS0ReEuQKkknEuTJzIeW8LfaewK+qkBceqePqlqhMIovv+c9M60m6RbSKhd7VGXaqbR1FTcTAZcRLtkIMOD8jM/WHlWRMymF7VQDpxpEdy6fKpt0qQtVgaIOgvbyE4ei4uvK9Jt2YS3Xb1p1QWgHd2GWNxr4J8kH+ZVMtx50xwhrhcPCV6MEF1XKgklXwuijXDVYkXU8tt1iSEf67IIG5cgAAAA==","photoAlt":"The blue bay curves along a pale beach and the waterfront in Nice."},
  {"name":"Barcelona","title":"Barcelona","zh":"巴塞罗那","code":"ES","country":"Spain","region":"Europe","regionZh":"欧洲","town":"Barcelona","district":"Barcelona, Spain","lat":41.3851,"lon":2.1734,"photo":"assets/travel/barcelona.webp","photoWidth":1400,"photoHeight":933,"preview":"data:image/webp;base64,UklGRjIBAABXRUJQVlA4ICYBAABQCACdASo4ACUAPv1ork+rJaQiLVZskWAfiWYAv2uugbRSvljRHvXhlPZuCpD0vrSJ+m129O3fuJIZbhIlzeyE4pOxxb+d0n+0ewAA/vQy2479wA9kGplpM1cw/kAjxwxtR/dKjIRVeW4DaBCfLfiAP+eq5MO/28lVdf7vq6ma6E3MsgEH2k9wu1Ig7zhJxx9PBjC/CnsYDJ1PAGTlCflBDgApjKU85cylzUTEsiBF2CTRvMafGQVMnxsbvoO+dV1I69f38Wv/hvswAAIGzxtQjqqCyRmHgk30L+mFbX3XDamD45sK9IFORxzkwQvvmvKmDMz6eR6nDU9R67YW87wELEbslF+N4kbaQQD6gR2AQ6JbRLCZr+k4GQ2hj+DJdDI7txmAAAA=","photoAlt":"Stained-glass windows cast red and amber light across the walls of the Sagrada Família."},
  {"name":"Colmar","title":"Colmar","zh":"科尔马","code":"FR","country":"France","region":"Europe","regionZh":"欧洲","town":"Colmar","district":"Colmar, France","lat":48.0794,"lon":7.3585,"photo":"assets/travel/colmar.webp","photoWidth":1400,"photoHeight":1050,"preview":"data:image/webp;base64,UklGRkwCAABXRUJQVlA4IEACAACQDACdASo4ACoAPv1wsFErJiSiqrv6AWAfiWIAqSdKxs/Re9uue7BauCIZPvCm3r2Jwk/8lDbyaCMD5D/l2wm+1A+4Igbrur3/qlRsMFqtysS6h70mcKtQCfxhBlBpRMyf/lXizm557TprYTigAOF9YV8FFjwp1TSTgMF4HABS4+jPakiTg5aLejES02jfBj2BPOgqfnGur5vp+oOlrD0nV57rke7ggVerzsxCmwY/2Osa/Ms6nWrbWPq17DHM0RT2IRmkg43hvU8PwJF50l6Qg/D3CqnARUCXB2bVnbbxpEOyxGIymIKjq+peXK91wFb24DrPT+9vDtaaea9HOkFJVY05CJYQe0ZLgIA5v3hGU21wB7hmX/MW5DZthUaruAsyqbZimoEvXFY9f6p5fbLw/dPUvOHdsb8r+Kd+ZTGJqVcDbrnCseriawOhuDJ8f7qcfql8JwaaYTZrlFljTmZsh0FaaHMS9x51mXxJkDYAKUOmnNk4VooaLNmi7yoW4HFJQXhBs1tfrSAB8Ylzl53LraasZQ/euS9mnkcucpOfVZvE5toHbLRGXf+yPDBw53KtOF67RoQLcsMvbBs6fPS6YFpxTL7sBfifpDgLkc2e2xY8DH68w5byuscm3nH0ELOVZyMaPI/a2uWJBjc1Q0LZDVxJwzKWWe+9Jm6TNybDVVch6z2fIEs0DFYDdftIlmK/OB0T3WyG/O3JLBu5kihzZHzGHx/jVRAzFn+HBEf9TV7o4CiJMyeEejOw+beIAAA=","photoAlt":"Flower boxes hang from half-timbered houses reflected in a narrow canal."},
  {"name":"Prague","title":"Prague","zh":"布拉格","code":"CZ","country":"Czechia","region":"Europe","regionZh":"欧洲","town":"Prague","district":"Prague, Czechia","lat":50.0755,"lon":14.4378,"photo":"assets/travel/prague.webp","photoWidth":1080,"photoHeight":1080,"preview":"data:image/webp;base64,UklGRtABAABXRUJQVlA4IMQBAABQCwCdASo4ADgAPv1krFCrJKQirBqsAWAfiWQAyJB86XDSn1E4147M4UwbGah4aQsa/kNIZBquwjZny8Cfy1FJNKBP05t13elyT0uT0HW1LIU5P2myfCMDkHVJAik9SR0oWgAA/vkA9jaV+Cx919n+148rFa+tq5ks2HNltnbKFGOm2dPSjVlsNNuNnFfuOFPXtme0Kc8xUFejTEoqhlG4RCXIEHZ4uS+FoaeBpMTK5cfY/rp6VpatN5ej2tMGzevKVUCxfnK+KHWBRnSbqFoeJs075iDsltFtfVzmsezIQ+ThVPnzMPlLITIHyZvZKePj3/CZua/Sr5Du0f66B4HR2zmlFJDpz3dUhsoY4vxY1ARhU5kqL3whcqyYlulHHh5OcjZQqLcZD8iyobyqgXKd71bIWqAiPxp1Z8wDzkMVUdLCLlkBdX4Ajfhb3n4zorwYbParcg+pEQ7AaAbFI8V5nzruu5OU0A7pmAK6G/2GAO101gz0/xkSljlfIGqXNCTHzqgwYMAIwip73OZtICgM3JxOV/uw9+wFe8oIetXyZ11p6DfqdIybLVsmTe28z5hA1LNe3nSf4xFicjtK2rkqSUcAAA==","photoAlt":"The blue and gold dials of Prague’s astronomical clock on the Old Town Hall tower."},
  {"name":"London","title":"London","zh":"伦敦","code":"GB","country":"United Kingdom","region":"United Kingdom","regionZh":"英国","town":"London","district":"London, United Kingdom","lat":51.5074,"lon":-0.1278,"photo":"assets/travel/london.webp","photoWidth":1400,"photoHeight":933,"preview":"data:image/webp;base64,UklGRrwBAABXRUJQVlA4ILABAACQCwCdASo4ACUAPv1yr1QrJiOjJXgMyWAfiUAXmwLgpdn7gnVV19/yWkcQdtWqFqZNTBVVPfuRK4izQ86X37ltAEdeUsXB/O/pgTbu5wU+MXeb8ML7Xu5+ALB+tu/sKtxY4jeAAAD+7TjVorcvIUPrpTMKG+GyY2+8nnLi1djZIePdEY2Yc3+yU1WjiQbr6+mEMM2FYBQc9rXuabXDB/SPMx29ro9lXsYOEvy/9UI5TQ2QoEeYPwjvcm461ulM3kN82HkEZIOVVqjAgFUM3rw7/4m7retgVleuKlFcllbTANYikT0B3HEVYrq7/Wyty2NRdo6B30HvAAvYvsNArDQMQt2xyIpUM4XEfHH4/supkrsuJyR8zSrdJzNqI6j0W9GjXp+adWjg1I3tU+0SVO+GbHe0oXN+yjbvqXAHjgMpIlz1kCTjtsL4p6kynp0nIWnWIIW8EW8AQD2c29deAhbAACqpV/RWQNBRLfHJFyjkIGunDzdx6FKxdsLpoqUkofbkhiUXNlkYS9vPN0ziO6i+uC+QotzP89Qn6Pxox1fJNxQpksYyZbzbRgVUeA7LlAA=","photoAlt":"A portrait beside the Thames, with Big Ben and Westminster Bridge across the water."},
  {"name":"Folkestone","title":"Folkestone","zh":"福克斯通","code":"GB","country":"United Kingdom","region":"United Kingdom","regionZh":"英国","town":"Folkestone","district":"Kent, United Kingdom","lat":51.0814,"lon":1.1695,"photo":"assets/travel/folkestone.webp","photoWidth":1382,"photoHeight":1080,"preview":"data:image/webp;base64,UklGRlYBAABXRUJQVlA4IEoBAABQCQCdASo4ACwAPv1ysVIrJqSiqrQLAWAfiWYAxQu+DcBNhBf7hdhuUl36bW5fbOnO46akx552LHoOTRSCRTr9Kps9KTPd7cgsl1YQp/enSl8wAAD8WlUc6KgwBVSPEKHcEXSnU7C8yQ+5xRZpf8rO6ddSCClxRcPiMRTK9XR7gDm6OuHlcnKzdDKGkrRbeFVrjac95hUwnM8gf2BAr+qGjVWHP60UysGW3wbYZHUDJGEVaSwU+SsM+ytZ9rr46Rhgy0SFOy3K5Xr1IxBwX29dIK/CBToaMCIDCuRaxjeRonQPueoJ0RGgWuQdCRSfPNDKP7KOslUgHImvls+o6GrKyrOnz+fiUYOqk/PKuJuAGAIKX7lYowWwrLLvnLsY/WK2J5xCGsYjSGRBIO67p13nFXM5PbWHHziu2YKLJel2IqKTfJSfmAbAAAA=","photoAlt":"White trainers on the grass overlooking the sea and the chalk cliffs at Folkestone."},
  {"name":"Cambridge","title":"Cambridge","zh":"剑桥","code":"GB","country":"United Kingdom","region":"United Kingdom","regionZh":"英国","town":"Cambridge","district":"Cambridge, United Kingdom","lat":52.2053,"lon":0.1218,"photo":"assets/travel/cambridge.webp","photoWidth":1400,"photoHeight":1050,"preview":"data:image/webp;base64,UklGRsQBAABXRUJQVlA4ILgBAACQCQCdASo4ACoAPu1kp06ppaOiMA1RMB2JQBeNA6Zkmo0NLzpTjaNllAHb/mzjZ4qR7Avfe9P6rRk0KKZ54dW/1KvwpP0cPvyj7tLFW7hRPiCLNr4AAP7VCjjFbgDrMOAup1w13tdy7xF7n5dinbh0DTvW8gDPX6cRMvxNdYjj45kso2F+ufV2sO/qJbilMaiubCpkXtvG4Jup5MN5mDa6SUYK6UvBkN1Vvbeh7K8FIq5BWY1Oe9V9ikx4A3pZeu5HFkZxLTKi4rI5IaIsWhu69FJhzISVYRv3Z1DBOwZKEshWxam5ksFyw4mlbbLkG6ok+lrLLncPhqatbgGQWy5WOkrRlorkwPWIW9jy2+JEQPZPgOWucbaQZY/cL9P1FuBqRAgaFn1D8ja3u2zFMNVMDmEkeaNuFphj1eTyGoCS8ruv7ZDN+1xbISM31oxQ8qiCXa6lb7tbsSLGQZ3+oLh1UAn3+ZSA76jPp4COHw1LEaS/I5ynjh6b8SPH3/QHfswCrWtc42mDsiysJtnWV5BG9r4p0wtkylKwWMnwdo00Vxu2wir9j7VJmggCWpjQ/slAuTRPiKAAAA==","photoAlt":"A punt glides past a weeping willow on the River Cam."},
  {"name":"Oxford","title":"Oxford","zh":"牛津","code":"GB","country":"United Kingdom","region":"United Kingdom","regionZh":"英国","town":"Oxford","district":"Oxford, United Kingdom","lat":51.752,"lon":-1.2577,"photo":"assets/travel/oxford.webp","photoWidth":1500,"photoHeight":1125,"preview":"data:image/webp;base64,UklGRjwCAABXRUJQVlA4IDACAABQDACdASo4ACoAPv1mrVErJSQirVmaSWAfiWUAxCrytc924uDQnPCaH+OyHFnuBmjPb3qOVQK/vaQqJcc1U5+D4ThWV36pnqp/oE2An3+aRsikM298FYr4sEDzkLUKDJ+6eScVQ7H7v4IsAAD+sR+mX5eooVFjY1hGpzYHihW+hrr1KHqrJ26eWjYJkpPWhkXQ7jCSGAQl1Lb9rqdpoWwLyGOuz8Rfo+A1KvU3EA702/3ujUsHRnZz2/e29UBMbXPq2W5/FtLuDm7QOPaFSlw4A+mBHmIJoIfu/cR4QU0yz8uV7MAHhV905cCb8fybtvvMrTeH8+ld4skpT/puoq4+s4IPSqolEHM7G8+rwU+ucB33kdVoGIjpAkWZGDgITnWkPwUglai2mb9A+VIqhr3QtZSP6/2GGACtbKK9JpNHGEo+ROk5TID3hZ1X5cfW7grzeQCdaK8dIB2oc7edLwDPSf3hxehihBwjEvTbnyJ51e7pD3veIBxCQaY0aEouEIhd3JolAga792Xry6GEob7bdu0HZGGvW96vrxrjoOigbfJ7z7L4qIc5a9uEntcagGdIR8oJa9aSYmWk0I2WwB+1nG7OvOuRocoGhevo6a7DlwHBQPkIkckU1y3+TcSJ3GSAARl5ZoirqCGSrgQLkhaQ6FFYWywnO8Mmznbv/mdew6EPXy5V+5d3qMDQ0Ly0ecJpH4V0prrsUadepw77GVOU9HH03NGuAhdTTG5pl9tIAA==","photoAlt":"Stone college quadrangles and spires rise above the rooftops of Oxford."},
  {"name":"Bath","title":"Bath","zh":"巴斯","code":"GB","country":"United Kingdom","region":"United Kingdom","regionZh":"英国","town":"Bath","district":"Bath, United Kingdom","lat":51.3811,"lon":-2.359,"photo":"assets/travel/bath.webp","photoWidth":1500,"photoHeight":1000,"preview":"data:image/webp;base64,UklGRjoBAABXRUJQVlA4IC4BAADQBwCdASo4ACUAPv1qsk+rJiUmrVZraWAfiWUAx3AJ8fC7/JLfwa2YozG6hgDBpF+GwzIdnJigyfE281O+7pMM5F+HVzGCAAD+82jpl8PK4D2AV2jm9Y8jem347aw7oPcH2D+02/LhnN/r5CUz7f/YD2ZqpxpeD/2MsTkFSJ1Q7mYWbdhzHJRPeEAiORzmLU1+GNagMOckIIO7s02FCZ3+K3LRsZfnKw9WNL8rzlVYwdIv5UIZNKmBDxKWqhx5Tbt/y9VTNQiWov+96EzjomsDlwZuDXLbDGzX0L3RBeXFZqGo7aJOpfPiXawfzS7sh02+uHeAe+wcmHvZnaeS0gazC5m3lyA2VKAgC76jinybiNh0zZ0b9yndDpfc9PsqwuWIVBuDmbfJry1UptAAAA==","photoAlt":"A row of honey-coloured townhouses borders a lawn where people walk and play."},
  {"name":"Cornwall","title":"Cornwall","zh":"康沃尔","code":"GB","country":"United Kingdom","region":"United Kingdom","regionZh":"英国","town":"Cornwall","district":"Cornwall, United Kingdom","lat":50.27,"lon":-4.9,"coordinateScope":"approximate regional center","photo":"assets/travel/cornwall.webp","photoWidth":1500,"photoHeight":1000,"preview":"data:image/webp;base64,UklGRtABAABXRUJQVlA4IMQBAACQCgCdASo4ACUAPv1usFMrJaQiqBqqqWAfiUAV9wTk8Ic2hDOEbHMi/gacfKt/cSMFkRZzF7x10um3ptOoNW4JMSe6+BPX60VpBoqXY++5R0JwnKbl5QBl4FWMtAAA9x7lo1u/5jrT7pe24PC7P3a/7BBNR9csavz3CHZLcq/4YDvpfnhVvNP3yRna4sYYrjDKqS0CFlSWde6Bu8ivmRGT8V/kwrkwmjzfnTRhJRFwBggpf4fKR83NIMQZoN5+nZhF6NmYr8uC3FpFlH5XrWUH2PsvZ3A5PZmDiM/7kDTFSnQXwfmZ7AVuxXu6QIlNCGFM56/qhrEvyyc0jERK/lXCQHqkJt2R12O/DwGv4TXYBQJAOEqAixjkLUDgdzrircXLfqV/5f6Qhfxltytauwf7u56WiJ7mDoS0VnLj0h18oXgMF0//eIPi8epfB+ZNpGb9srtve7BufSqIbBKl7hM8JuYzJa85fIWFo4NErFbm0VJjhe1WHxZaHFNys3ZNgp5n5p6mbSZmchLUMs5iaIRJ9BhgmMBAqMPZTvbXK51//eIUe7Rcd3/yijQQaXiPqsoWWwcwF3KRJwTRdes3UdOb3yAAAA==","photoAlt":"Steps at the open-air Minack Theatre wind between flowers above a turquoise cove."},
  {"name":"Lake District","title":"Lake District","zh":"英国湖区","code":"GB","country":"United Kingdom","region":"United Kingdom","regionZh":"英国","town":"Lake District","district":"Lake District, United Kingdom","lat":54.46,"lon":-3.1,"coordinateScope":"approximate regional center","photo":"assets/travel/lake-district.webp","photoWidth":1500,"photoHeight":1000,"preview":"data:image/webp;base64,UklGRq4BAABXRUJQVlA4IKIBAACwCQCdASo4ACUAPv1yq1KrJqOnqAuJYB+JYwC/HaqwgQKsxgy2/qHJhQAI9esAjm0ju/qWdt67dEnIeG77cbz7GPXUjcv5ZHXoBbQJcFdVrMw/DTLUgAD++LLRoU2wT+NeDr2lNEaTV7w4END8TN2QRVRyYHFG1/cLfO/VqRJxNhJIffn5DIgYpXyWHkLReG+rhA/UF+D8/MPCsMBpzvNS3YQYu5/MPWVBOnslEYoDMk2GbxMvurSdg5oEMX3NAuSikJBbEbhQKGqcBrUYgEYU1PuydePcA0dQy+rUdrJu5JRV7v7otCPLtCHdkiK8Aok9nYkiVc0gid42veyfu1l08xe4dEK+LyyxJEOU4jktO3QFsUQIDijPdlXXhUeicybkVukC32/9NEqM9d0nAL7Zfk51neaejN3lxx/xYjGasvsTNuvsa4bsHGp11hamHU2HIXTt/EwMW0KS0T7rF08AY5/2aCRNzdpd+RuQ/L1XPw42qC2n9A9SumlE1OljxCAfLggG75RiRyeMA8XO5NnfcStIK9QkyJTyuOe6B4gspAAA","photoAlt":"Wooden rowing boats rest by the shore while geese cross the lake."},
  {"name":"Edinburgh","title":"Edinburgh","zh":"爱丁堡","code":"GB","country":"United Kingdom","region":"United Kingdom","regionZh":"英国","town":"Edinburgh","district":"Edinburgh, United Kingdom","lat":55.9533,"lon":-3.1883,"photo":"assets/travel/edinburgh.webp","photoWidth":1500,"photoHeight":1000,"preview":"data:image/webp;base64,UklGRg4BAABXRUJQVlA4IAIBAACwBwCdASo4ACUAPv1orU8rJaQiMrbZmWAfiWMAwgnc4HkAXFq8zwgxDJ+c9K9LzLXUAX2Knnd2KTh+H0pjZKTOJXJBxNeUAP4Mwns3mvwfEQYC9judOxoelVArN8bAd0n4WBlsMYSJczRao1eRpk9x/BMzQc/Ysw6OE0xjwDLjFJly7PBXmkTb524wb+teTXrDLN3PMOawtxztHV056mTO+zJFerFw6ckHBFCG+VkmkR7qOG5H3KTA2lQFk6s4GAFtVm9mzIhWkrdVQ5jJ3V7eEJafb3VHcfUvX5txZne/efQLHbWcBsxLOSNg15xFbxrUuxnzS1OnHOPUj4+d9gvNAAA=","photoAlt":"Visitors stand between the columns on Calton Hill, silhouetted against the sunset."},
  {"name":"New York","title":"New York","zh":"纽约","code":"US","country":"United States","region":"North America","regionZh":"北美","town":"New York","district":"New York, United States","lat":40.7128,"lon":-74.006,"photo":"assets/travel/new-york.webp","photoWidth":1500,"photoHeight":1125,"preview":"data:image/webp;base64,UklGRoQBAABXRUJQVlA4IHgBAADwCACdASo4ACoAPv10sVSrJiQjJXgKaWAfiUAYKuaYn0LNGGRhVDzj9ab985o77UG2CW6O/Je3bBdbt6oWZwoHRK6IUGx0X2f8SappDvUoAAD+3q9agV825JGFm2NC2/Ah0vxBrIlY5MxGGTP2PFemPXHBW7WrTuckqcBAialllsyiCbstQnZIdYD+ovjkid+8mYLT37XRSXvNBr/beI7npvkq5zjoczpLPFfM/CbAd3CW0DhqXaivNat2oZZp/VC/PrKQokF5LoZhvD+z4enmHts8u45UA6hl+1Ew/1CpvD+o0hFga9c9/S6SP0auWjeQ9VOGjkeyWNtQaZXdU6rvW9/gHGx6GZj5a2BnYjrGG1s95yQ1kkyEVse4CXSBWps1kq5xU5MVB5wYl51yqmcmnXY9CQme1vsgFCQSbUyzJqdSWgUHMaUlYPcHpJkAEv+gh8IHX2Yf0MHMeyWuHUsx1FhLYDM42zUatj3rs8qPa+dHUgSeAAAA","photoAlt":"Van Gogh’s The Starry Night, framed on a gallery wall in New York."},
  {"name":"San Francisco","title":"San Francisco","zh":"旧金山","code":"US","country":"United States","region":"North America","regionZh":"北美","town":"San Francisco","district":"San Francisco, United States","lat":37.7749,"lon":-122.4194,"photo":"assets/travel/san-francisco.webp","photoWidth":1500,"photoHeight":1000,"preview":"data:image/webp;base64,UklGRswAAABXRUJQVlA4IMAAAACQBwCdASo4ACUAPv1urVArJqQjLVmaSWAfiWUAwKAutrLbDGdYVODM/8Aq0zA0WoPP+or1Q7FBxb+b/i7ItEK101172AAA/ucLy2AcRfM/5/27Cy4PGAzW2b/5IvnnBNuFRn/vXIzLW3kZQ1iAcPG8LrBkrM3m6MTH0u073dy6teGFEG1AEZHZQsJKkLA5Vplia4avSB7Q61lU2HK9mKfrZzKb2AaKXGMqToqSNmGMJoOaMRLyCAKAO6h+gp/rAAA=","photoAlt":"The Golden Gate Bridge spans the blue water with San Francisco beyond it."},
  {"name":"Tekapo","title":"Tekapo","zh":"蒂卡波","code":"NZ","country":"New Zealand","region":"New Zealand & Australia","regionZh":"新西兰和澳大利亚","town":"Tekapo","district":"Tekapo, New Zealand","lat":-44.004,"lon":170.477,"photo":"assets/travel/tekapo.webp","photoWidth":1500,"photoHeight":1000,"preview":"data:image/webp;base64,UklGRgABAABXRUJQVlA4IPQAAABQCACdASo4ACUAPu1eqE6ppSQiNV34ATAdiUAXsY0B/+BH/9U/wDXpcyj7QKzJDww8hO3nrfdLj/nLSAR+MOQGSsUNB7VEGAJ5pgAA9wQjIOEnhFJsR+ePWulv5/h2+WHjKQ/CP3bRuv4uw0oyz/DNdYpcruAw4V6h6mRexvY4Vj35BzJDIl2RGns9H3PWcRqhcH40xMz1HgTyKyOdSWfq1Oio4rSMTPoFlJXH5CyhdKwqnX/iqeIv650tyqeGURSvAEX64dB3qFedo8P4OMxk0CVw24ZFYPxhjmLcPHf4plYdnGMogBA5kQANSrAbCpGgYAAA","photoAlt":"A small stone church stands on the shore of Lake Tekapo below broad grey mountains."},
  {"name":"Wānaka","title":"Wānaka","zh":"瓦纳卡","code":"NZ","country":"New Zealand","region":"New Zealand & Australia","regionZh":"新西兰和澳大利亚","town":"Wānaka","district":"Wānaka, New Zealand","lat":-44.7,"lon":169.1333,"photo":"assets/travel/wanaka.webp","photoWidth":1500,"photoHeight":1000,"preview":"data:image/webp;base64,UklGRoABAABXRUJQVlA4IHQBAAAwCQCdASo4ACUAPv10sFUrJiQjJXgJmWAfiUAYOYRm1dp52g47tZbbByATDLYn7d2NuA0WDBcoSvVT63FIpyv4OJMvlwB+5V8VqLzP3dtWfCwAAP7xwt09srh7R0nfi52Rt1KSrM7pNCXHtflvRV7dXqR8MmL3fSsxStKVgGcPQnQgF7PM29SF4kRT+e6sLjaptgTqcwflVjyMsH2iHTSQVQJuvXFkilUyzGp1WxfZ9YO3CDs5vsV4wpQJeAYTpqXYeXfJsdFvNpeme0jR9jdYlIoF9a5s/lJ96tPzj30qDjdqNa992AwGmQdoghVBSxl63jPxUr/WQiOY5LMNOjjdN5AeSzXNIAjJcZ60HOvgUzlBRkgoCPLddDcw7d3s9glvMyOGlKaQDq+mbgh/8YzJrEBt15GbVF6xtVjSBbTvCzdHhRjnPm9so557SfM1v6Bvn/VfjQpHnYuT/69mJkQ8UZUoQrsaAPdxdIUAsibgL0dgAAA=","photoAlt":"A portrait on a grass path between rows of lavender, with hills in the distance."},
  {"name":"Queenstown","title":"Queenstown","zh":"皇后镇","code":"NZ","country":"New Zealand","region":"New Zealand & Australia","regionZh":"新西兰和澳大利亚","town":"Queenstown","district":"Queenstown, New Zealand","lat":-45.0312,"lon":168.6626,"photo":"assets/travel/queenstown.webp","photoWidth":1500,"photoHeight":1000,"preview":"data:image/webp;base64,UklGRi4BAABXRUJQVlA4ICIBAADwBwCdASo4ACUAPv1wsVQrJaQjKBVZyWAfiUedA92In6Bh/AQkwhyBtIi4HeAjA8d8XKPnSf8rnHzjmo7KFPniWYi5/Jv+hYAA/uVaPj9fcPbQMfpNMT9tvKyXSvP+N/N6xTx7Wo8vgZ2RoFGBJISvgVekD8z7LWRfHpjorGtOFs0fRiK4TyZEcd9bXgrMAqpxNhKBhsT93K2n3UmmnqOMaahFJUKI9eivunNsAs5g0YWmPZeiA604OCBMICMnM2xVj6gq5KGbFWfznUCX/IjKHEJZn4KaRL3oaVE0W65gcAoFt1jx5PEVeFQX8ID/eCGiiUBHSpwbpDBas737G/rNRc4uaBac4Lnk6/ERW4nAq2f1c7GsbBdrKe3LPIgFUOQAAA==","photoAlt":"A view from above Queenstown across Lake Wakatipu to a jagged mountain range."},
  {"name":"Sydney","title":"Sydney","zh":"悉尼","code":"AU","country":"Australia","region":"New Zealand & Australia","regionZh":"新西兰和澳大利亚","town":"Sydney","district":"Sydney, Australia","lat":-33.8688,"lon":151.2093,"photo":"assets/travel/sydney.webp","photoWidth":1500,"photoHeight":1000,"preview":"data:image/webp;base64,UklGRg4BAABXRUJQVlA4IAIBAABQCACdASo4ACUAPu1opk6ppqOiNV34ATAdiWMAyYhX3LjRSVUX+fv/kOWKRXztUBVC/mE+U8o381GTyT+lUqGYIp5KwgzM6Zt3OAAA/uFmNvD1j7SReRJn0EulEHmBFvfEYofJ2D+gWwALXMaAXEubIdbZI0LqRBQbhQvfAop4sjNQTKIM/vTIxOZOsB/dJszclccp+HsHMH/m9JZFHpO+gKxhbngD4Hk67p/9gmzCRQxgqML5h7NW4L0gqE1Sdsj8ppdcLBlHOyLa2KueiHj9C5AG18h0v6BS1FxDCPBNV24eJgT8hSgGEhW40VpalUBVahmdSsSZOvHZn887jlAAAAA=","photoAlt":"Sydney Harbour Bridge and the white sails of the Opera House face each other across the water."},
  {"name":"Melbourne","title":"Melbourne","zh":"墨尔本","code":"AU","country":"Australia","region":"New Zealand & Australia","regionZh":"新西兰和澳大利亚","town":"Melbourne","district":"Melbourne, Australia","lat":-37.8136,"lon":144.9631,"photo":"assets/travel/melbourne.webp","photoWidth":1500,"photoHeight":1000,"preview":"data:image/webp;base64,UklGRvoAAABXRUJQVlA4IO4AAAAQBwCdASo4ACUAPv10sFMrJr4oIq3LwB+JYwC3fEnMfHd1b4/6rJI4YjD9wltugMoagVkhsR8BDfXsx5UumoHuAAD+6AC+dP8m+rLSir+vWlooED72jODAm0EKg46LiB3/xrvSVI+wb6uyl8MNawe1fmZq30rIPHvBNM5MToQTJWPrakYNRxjIj+4shryX3AWG4rMfhjEH4vOY+hVQtFYgdQPUTv4aFH+b6YFLGkk5TPuu+otvoxiRDZEgovUOAalRBOYyoFP6MDYje+lFUoBXLdtAAabqvkiajJPWRmDHgK4B+nZpSjupjXCxwAAA","photoAlt":"The Melbourne skyline rises across the bay beyond a coastal path."},
  {"name":"Singapore","title":"Singapore","zh":"新加坡","code":"SG","country":"Singapore","region":"Southeast Asia","regionZh":"东南亚","town":"Singapore","district":"Singapore","lat":1.3521,"lon":103.8198,"photo":"assets/travel/singapore.webp","photoWidth":1200,"photoHeight":1600,"preview":"data:image/webp;base64,UklGRhwCAABXRUJQVlA4IBACAAAQDACdASoqADgAPv1urlIrJiQiqrgLAWAfiWUAxzb0taS2EO3QndX0Jx9a83Npc2RiThR4u2M6Kb+a3b7T2+VXcfWz8FCBblG2iZRj+XV3HLwvWL+NX9cCXnrigpg+xw8gxQAJvfffqAAA/sla0CC0S7bu8Y4+7c3jOAIoe06BphXP2a1qzZkz28ZFoLL+MZV7gM9wqsATUV2s/ExFRs9qmaXurn0QdhucjeWm+DQbai5lQVv+DEtau3m9ihQGq3gg+YAhyUFAww6eoYrMSG4rcgtrUwtwOd3mhQy2rcErrs3ZSONly+gGsvS2N7uVIE7B2eI6IBTH12W+rgT0yyPZRDn+N8eP/1VCV7l2K6N5ckDJ6JkpI7S2Laz2OlmRwyk2ryQhBb6bvJu0aNA6MVkpvEf3KTzDB940olbZgHz/IxcDZa04EDBmUbm2qsYG4JxgWPBYsD8A9YGmgn0zHUZ+wHIbQxF+mwNonQCwkhi903RsKNtdMWqbF1Z/rZYKITOaQQomZ/HJKk4C63rNcVoud4U+JR2rKbc7rQWoSTJOKM6DpEHMLd6bsvjVFyc3MAT/LtLjHwl3CyX/tzgBWldeB3PNTg0leiTJEoNrtbX7s4GCM4EwIBozP1XHJu971Ujctdvt6CULzo427i1eBwiii1NFAvQPiA5dXVFR2NucJeGLCZuemnqlmEev4A64AAA=","photoAlt":"A Christmas tree stands in front of the indoor waterfall at Jewel Changi Airport."},
  {"name":"Penang","title":"Penang","zh":"槟城","code":"MY","country":"Malaysia","region":"Southeast Asia","regionZh":"东南亚","town":"Penang","district":"Penang, Malaysia","lat":5.38,"lon":100.35,"coordinateScope":"approximate regional center","photo":"assets/travel/penang.webp","photoWidth":1543,"photoHeight":1600,"preview":"data:image/webp;base64,UklGRigCAABXRUJQVlA4IBwCAABQDQCdASo2ADgAPv1wrVArJqQjLBgMAWAfiWYAvVAnJ8ymzadNFOOv0XhgcwMDHZrj6c37Yy7z30GZi6mBv45HR7FTdqv30rermA/eWUKP8P0HuzBi1LK3uxSnbKEBwJvUNRFgopKSY7Wy+Yk7Q+fmIYygAM3paJSdJQn/y0KqagvaelQqqHWoTjfl0gqRLSA+7y0Pcit+oRSbEFNdMqbVupuqNM3C2uQP5jyvyYqoUb2kHuikGi/WzmpmMhJIxELmqHO9hdOJJyZD6ir83HVtIiyt45WUzVS1PTe4u1scYWEgQmRdM8SXktAS9QlhdCNcoXpn8ouUfrTJX4KSEgGn75M+jTc/nNj7QaDHsSryQ75Ui20eM1dLc/we2YKzKDYwVoa/T94g+xlFCP58O/lMP2m7fr9CtsusJeUV3Pw1rQ7l1Ct+nEDevFB5ANocsx7rR5yGckrRGz3fu/4y5LgsT2E0RBGqcCJ4PZkfDyR71wB6AU9DiZvm056p35b1E3qS6b0Vuq+MRGwMFXPOM4TiZ8dfgnu46GRC8OWRcbFKPAwn8l+Yrwqbv0nlDIBHKTj+4vSW0QUHI0ew9eM37so9Z76rlaBoj/+olWPxLCds3LG1sYikJE6uI3gsHGt0HDWJc22g3wqg86BYb/4k7zrsjiCKbu98R+hkiAhfpRcRBcr5A2sIjblhydcnubSptLbVogGqv8b+EuOAAAA=","photoAlt":"An open Black Thorn durian shows its golden flesh."},
  {"name":"Phuket","title":"Phuket","zh":"普吉岛","code":"TH","country":"Thailand","region":"Southeast Asia","regionZh":"东南亚","town":"Phuket","district":"Phuket, Thailand","lat":7.95,"lon":98.34,"coordinateScope":"approximate regional center","photo":"assets/travel/phuket.webp","photoWidth":1067,"photoHeight":1600,"preview":"data:image/webp;base64,UklGRvAAAABXRUJQVlA4IOQAAABQCACdASolADgAPv1qrE8rJiQiMBgKqWAfiUAXZog4YP/7262/wExs8dY/8LGEkfvk8OaZwBLomgZ6Be81RuTVJm7IMdIQ3Qlv1sAA/t6ocP6itM+wLg6SQv75HX60VZ0NCg1L+rbExLAocsGKi0TBVRuAgs83KxeBSwkPQoXZ05SPEmskpKaeq+HyFCaj57ZCPQFQhjpOAClsqF2uXZhNzR38JxPQyzxRZFUVfl6YwK7Tcsd99GeDAXO0AUNhcl4FCzH+7zmyjvCF8X+L/aPjpx/iADGe+VTzCJx8QMFDxhaAAAA=","photoAlt":"Orange and crimson sunset clouds stretch over the sea."},
  {"name":"Chiang Mai","title":"Chiang Mai","zh":"清迈","code":"TH","country":"Thailand","region":"Southeast Asia","regionZh":"东南亚","town":"Chiang Mai","district":"Chiang Mai, Thailand","lat":18.7883,"lon":98.9853,"photo":"assets/travel/chiang-mai.webp","photoWidth":1600,"photoHeight":1200,"preview":"data:image/webp;base64,UklGRgQCAABXRUJQVlA4IPgBAABwCwCdASo4ACoAPv1uqU8rJqOiMBqpWWAfiWMAxN26MdHeChlR3dP75NYi76fkDMn4kYuHxlOHsNbaOtzlNiAwEsRsCieN2dNuIwh4QvlCOqg5SAcP4130pgBX3HngEPY1GuAAAM3OoBsyupWDNuouWo8G5bQ7NuwyyyH890GgeMovwp/K8JnPbIku/gARcYFcA42dMflAXvKAjSFA7Rxvuwm9pecBtqzCC4dQW2rwfD0QBReAAyLyjNKny7Efy3L3h43FkH9VwIac9yPggBhWtqEew56EBBsEVbapqrq4K1ZLLm1daQ3wL2+NuAVmQz1xKieknMtK8fc6A/X9kVfQe381J5/TOEPu5hsdvDvCbrOREFz/2VIysKH5YK/Q91hBjFStNQJuNXtmYKMWSf7Jt7MVqyoCEB26oKdvjlgHdBmsL2BnLarnkA963je2DcqqkOqrTjgAvmM6hUxLJ/ghS4eEG6URJp9s9V6tt+m9su4u0YI7369RiPM+fMqurJUAZQk4uhYFV7hGs+b1ZP3oBJz222/FnFbGIIxeWyXUtVEkb2taQ3hewIKWtsHspCduFqDpWYrtK1Cu4WMvg/2Kk26sXeeSo2IQfw0tsnp4+q36KiuT2o6nS1I3cgym++hJGqcl4tf0/ks/7eQvWkn0LWFGm8GugAA=","photoAlt":"A woman sits in the shade beside the Mama Tasty bakery stall."},
  {"name":"Xinjiang","title":"Xinjiang","zh":"新疆","code":"CN","country":"China","region":"China","regionZh":"中国","town":"Xinjiang","district":"Xinjiang, China","lat":42,"lon":85,"coordinateScope":"approximate regional center","photo":"assets/travel/xinjiang.webp","photoWidth":1600,"photoHeight":1067,"preview":"data:image/webp;base64,UklGRogBAABXRUJQVlA4IHwBAACQCQCdASo4ACUAPvVoqk6qpiQiMBgNUVAeiUAQdRp/BvFdb496fktABFY1Gi3RQbrYwfVQQ+QRHMFA+9D+xeOys1dMnR5JnwMqY95MTCrVJuqefvegAN4hvfCch/uMaj/5Gzq7wJgmXHpqvpMzZWW/8jdNxSMG/1SceXYco8FfaQH8OPrAcbRnFdK0z1/HVNtLUvyH9ABFChCAC9vN6TJ/7+G/kRfa8m4EAKHGG5HUk2HGD9GvjnT3A/4fy/3uDMOUj7JPSHJinkGtb+uOsmAC+BSTZnrOC3/cy9sMKjpa1LrQpeg9COzKqFx+XmlfKwg9TW06EuezDkBTa6GruZlyB9qnybRIYRQCitb8Q3PswyjIRxq/Ajwl5XyzgRG1n7xZjaXukb48D9fnO35rD+3oCDuIPqdPHugrJZpcRLaqTkUnriNVKYbrrkCcJFB2PQsL4oDf9Mn3wbVys70KJ/8qOEnPnzdRqlVZK18HKlCHpOeZtl80jQ2ZesAAAA==","photoAlt":"A stream winds through a green valley beneath a rocky, snow-dusted ridge."},
  {"name":"Dali","title":"Dali","zh":"大理","code":"CN","country":"China","region":"China","regionZh":"中国","town":"Dali","district":"Dali, China","lat":25.6065,"lon":100.2676,"photo":"assets/travel/dali.webp","photoWidth":1600,"photoHeight":1067,"preview":"data:image/webp;base64,UklGRkwBAABXRUJQVlA4IEABAADwCQCdASo4ACUAPvFkqk6ppaQiMBgOqTAeCWUAw+gQtisfgemwai2zjmHZkFzMbQhV0/NTUJsb76hfJGbcJczjvzGX0RnXNZnYP+Y16eAicS9oPRhbPbyAAP7nptl01YmmUtejSX9b5atNKEBWJT+41BwZQkLfv7iKsYPtcaAV+6xtXoQpNglpvUoDBhlt9VQFtRsxbEDCpPYwPHzZt0Hkllco+O0iVEwrNZpPPH72mqUt+SESywwys3rHtwiliL+oz2t6234W1bb6++SxU6v8z8lPrsryX7C4WeICWita/RvudAVvGmffU22ve2sgOcnY8vLpmQyHKDmPceoYKup4N/aCTy1343iTwOvtIZqOw37V0piydZP3csOJj24+9J92VaSKNGMyp0BFOFMAPht4Zfpzj329yNqbpbb+l8AAAA==","photoAlt":"A woman stands beside a fallen tree at the edge of a grove."},
  {"name":"Lugu Lake","title":"Lugu Lake","zh":"泸沽湖","code":"CN","country":"China","region":"China","regionZh":"中国","town":"Lugu Lake","district":"Lugu Lake, China","lat":27.7042,"lon":100.7852,"photo":"assets/travel/lugu-lake.webp","photoWidth":1600,"photoHeight":1200,"preview":"data:image/webp;base64,UklGRoYBAABXRUJQVlA4IHoBAADQCQCdASo4ACoAPv1wsFMrJiQipXgMyWAfiWIAswwNyiKXSFpULP6tsdg53oJfW288cykcTO6spZnSXQg/w1OtCnAM/9lmJu4M+2WrT4hbXIILpzh7OUAA7mgZuP3nVMOO77stdI1KW5MFeY9v/R/6n66zSh+vWls3H5kMGqrSNNr+MsflN0nv5IdTg77BUdCJl895E3NXMbQhh3qvklS7+VZZ4I3hHq7Bng4YEzF+kssq6Pi9yJhPwHaC/HL34m6gSOEVcIeHNMHqARd3AOx5LBTMc6rEY/WhRzs7heE8t9sJWkl27t/U6WmXCeHC7/8bojY6yYjt4/+mTswBrblrJ0680pYQCwLVEKCCGioBG+64kqzo4d061hoSVqkPhLWqk4LPAcp7k/NTtbjf9Z5xN0iE3KeTcVFte7bWf89Uh4SNV5NSdPa9MuBg5WWhwIzZW0WqY8WQ4rbFOSFVb3NaNYSTIc9+nDkCSyWNJaYAVGmQ3HkpxeZgAAA=","photoAlt":"Clouds reflect in a pool on a terrace overlooking the lake and mountains."},
  {"name":"Kunming","title":"Kunming","zh":"昆明","code":"CN","country":"China","region":"China","regionZh":"中国","town":"Kunming","district":"Kunming, China","lat":25.0389,"lon":102.7183,"photo":"assets/travel/kunming.webp","photoWidth":1200,"photoHeight":1600,"preview":"data:image/webp;base64,UklGRsACAABXRUJQVlA4ILQCAADQDQCdASoqADgAPvFop06ppiOiMB1dUTAeCWYAuReNQTqza0lqtdXLW067RZbK62P+gtfClnO7yPp20+qtuAXprmHoe7DRL/x3lydTvT+NLxHyKcAIgKTnbkmZqy55cmAFbJYM+fQAFFLkqJaqy+JYOAcGRGhUAAD+wYJB0ykx8879dwU0DGcQyP724LJOrLd0HO+/3Nh+NumobmnLOw6EJzzAsaeYAdYKb4ls3E6Gc0XDq7TefkoqB7JC1Gyc3odRo/7zPrnykW2HPh8FL1u4VAFZivclaHzGhm2TlLqyJXaVtYac9zrQOg+sTXndoSgF3JMW+lalrpg32xEy/ANMUOmwzdwpylVqxe1ylgRjYB6Ch9H9zq3EoSTI8DpDoTd6J83wpNUr1mROUcip2vmJVoeWitHJsEbLvfmJdOQbWy68B6xEdmJdbNu6ppaqaHQV3bp/O9QpJN+OpsXhiGv4+YtItuIFuO0+FsM4ZdXbfVFRc+b41DiMLlvCGIH3+KKhINc47N5XHoYOuibnyth8vynHh2H+l0A50qw9R+/+vIN4bIN1qSSXcBXLm336pJ4Wm2Xg4kmNWRQJdA9rfJi0KYMOxlTBNMxVjXn9Jb9AG+8YsTL6SixstBqeMSo4faKW+Gki9IrkDDiTA5Ft0KJUyhDvZUp9t7DXUyaXqKaTSITtAi9XLDWwF755fWRZZ799kLwhHJrt4CRBjlGbXJ2dDOE5dQ7qf1MGeDD1CAuvZc+5QaVjN7mJ1hLJnTzq7qINMveisNCDiYEpKzeX/8eSp43XKj/wOO4kO+/AFKl0v27rpZwhL/JAeaMBESNJRFAsc7OexN+0a4iopTyVqbFdpE1nYOgdjzAebBY0K9a+3EFLG0lt8wvID7LyUvaRs4a7MiyB5uxEdIw1qD7SY9u3HmjsAA==","photoAlt":"Peppers, ginger and leafy greens fill market stalls under blue cloth canopies."},
  {"name":"Jingdezhen","title":"Jingdezhen","zh":"景德镇","code":"CN","country":"China","region":"China","regionZh":"中国","town":"Jingdezhen","district":"Jingdezhen, China","lat":29.2687,"lon":117.1784,"photo":"assets/travel/jingdezhen.webp","photoWidth":1600,"photoHeight":1060,"preview":"data:image/webp;base64,UklGRsIBAABXRUJQVlA4ILYBAAAQCgCdASo4ACUAPv14s1IrJ6SiqrgJAWAfiWMAvGBMyak1jJpF9bXqczAgjOll8T4MH7nWFay7Jy1K9r0hDdkGs/H+gf7wjPY+rMHNsUmwSFOlHsE5bVQAAAD+tMfOh0SSTbHCgbgR6ejPe7psl1cGKybk+NFhkbZyU4rQDitmbt4jG9fjHwdPIOP/jwwBqpCjbsu5o+ilFrGPNYBt2SZMr5ZoXpe3eiom4604ouCP3ILSUpDTO5huLVmW02Tx5OthEIq6CBkTjexcu21jDAFy3m8CyNccghWF2teU+2YWR3bzSdSRpxJdHQaByMNDzDmBhdGdu5oHDNWnNgmo4K40HSdJdZsgdeyQewndFqD6eARxDf6IrG3dsqtB39cp+kzOktsSAkA5EsQTaZJHXEslBAQAym06PtEGCaN0p+Hk84tOWK08HZCj75l8/jw2KIBxnNwRMAgFFjttBDsB6LQGWQm/puM85r20kyv/dYrE2JtaBk0GEkI4EtO5LFLe2P1pz+Gt2m6d2E3R+81NoOcjaOX2GcMljpNqt5AIGDaOPmYz7EdoPHS71ybyTjBOgT1/CMQAAAA=","photoAlt":"A woman in a grey apron points to a small piece on a table of handmade pottery."},
  {"name":"Taipei","title":"Taipei","zh":"台北","code":"TW","country":"Taiwan","region":"Taiwan","regionZh":"台湾","town":"Taipei","district":"Taipei, Taiwan","lat":25.033,"lon":121.5654,"photo":"assets/travel/taipei.webp","photoWidth":1600,"photoHeight":1067,"preview":"data:image/webp;base64,UklGRioBAABXRUJQVlA4IB4BAABwCACdASo4ACUAPv14tVQrJyUjJWmZYB+JZQDL4EMRqKuBHMI9tEtyob6MtTM3LtKp7QBVIIrVfSCcnTL+WdhZYsdzyoEZjLIv7cSAAPtUHhTq9bKVNta26AcDcyPsUT1iN4Aj3rQt5MS4TnWXfOXBgGcS4p73zvNjWl49g/3GXT5q2JQgm3eNibDZbHna1KVH2cBv9gLRkDzzbQd/9gCZnqocvjC9Z8ed+t/CdcVomNoBWBK80Dfeh8wQCkshzaMqZJ9TnafSIPy0IWOKN0cYiyCekub5Rl7AQe8QXmRtMy04wqn6FvRpF5wNmYeAbRw+JMRLhdm7mVnS7dF+rSuh1aJ0UTMANU3lk+V1aEmhlHFMssAFvHWSPquAAAAA","photoAlt":"A pale blue ceramic basin sits beside a dark fitted case and a book in a museum display."},
  {"name":"Hualien","title":"Hualien","zh":"花莲","code":"TW","country":"Taiwan","region":"Taiwan","regionZh":"台湾","town":"Hualien","district":"Hualien, Taiwan","lat":23.9872,"lon":121.6015,"photo":"assets/travel/hualien.webp","photoWidth":1600,"photoHeight":1200,"preview":"data:image/webp;base64,UklGRhIBAABXRUJQVlA4IAYBAAAQCQCdASo4ACoAPv1wrlArJqQirVzJIWAfiWUAyywXEDuEwt5IZ9j9DJ7vdwCqpffMvq8KyqqyTFtPy3pkT+FsGYD7q8xV72ZORSQEwULpmUAA/t2oLKwxdS13b7W+A4r20ZuP1ftyI5MZEHPR4SnVri5xh1b9AlJ6AZ+rjbx4bahdNs+YY1cPmJSFnMnRtlvwYMiAF/2FtiokZXGhMZR2IR4x2A0svsJBJZ67IfRRSUjh04b4hXcmdD1OK0k3WpMhLgoowDVzAkYLWiB4QjwN0iWBaXE7nipy6chi+s+Tv5inm0IZ/OQ/0As6iRAe+u6LCtTXdtO1yEY4PVNlrVg1xoGlAAAA","photoAlt":"A forested cliff drops to a narrow beach and turquoise waves."},
  {"name":"Tainan","title":"Tainan","zh":"台南","code":"TW","country":"Taiwan","region":"Taiwan","regionZh":"台湾","town":"Tainan","district":"Tainan, Taiwan","lat":22.9999,"lon":120.2269,"photo":"assets/travel/tainan.webp","photoWidth":1200,"photoHeight":1600,"preview":"data:image/webp;base64,UklGRjYCAABXRUJQVlA4ICoCAABQDACdASoqADgAPv14sFOrJyQipWsxYB+JQBdmOxbJuf0Wk+hGY16ucAoSjHz5KjcrIeNvsc1+4auslAiia7L7ISHGGQd7JMrdxpPtfRx0OXolFhqA6fc7XGCBqpb6eT1d0ct5g4EmNRReAAD5a1s+VWlw8OcngPORKGf66ybQWtXs4MeJdWFiJ/1D8/j+3p/BYu+v0AeftRMSSYb1d/W2qgh1zaCjAH0V9CtSEB9duDQeBpyA6DOZuMcZ6mYwsXv5zwNn7H23aM4EmY/GRvmMrAf/t+sPYWgzIt7UdrwkfqvWbj+Ji9sNNUFjbVjjAJLKZuUIs2lfHmfv2OgpK7z9VqW6jDF2vLXRaIbGeU4MNyImpvkgEC/ltm45RZ7+WkuTDObKNWiSlPTaizgOR0u1tq1vDghna+9nUtJkdKOV698WCr9sWtuQfTtzltkC7rpcPGv51phJG2d44mqzjFHD6GWFT4Ufv9cnetkKpcQyNek+Pa084jsJq3+L4WHGKnIaiDWiL++/gRnAljoTdeEfuWTtPX8NvVqZYnikgteQ5iPgbXdN+XqNdEbpMG35jxwIWK3w5W43W+UMXuqYBK0prqL4oPXpgnz2Ey6leMg62MMowLRaVEHjO2KLxbZ/kavSQjIL2roMLndW7Ix7jubcLAvJh5WGLZeOatWX5H2Q/G9+KbJs4rNdwaEN20fWlJXRpnX22umcFwvlDV2tAV2km/8pcECqnHAAAA==","photoAlt":"A street mirror decorated with cartoons and milk tea lettering reflects a visitor holding a drink."},
  {"name":"Takamatsu","title":"Takamatsu","zh":"高松","code":"JP","country":"Japan","region":"Japan","regionZh":"日本","town":"Takamatsu","district":"Takamatsu, Japan","lat":34.3428,"lon":134.0466,"photo":"assets/travel/takamatsu.webp","photoWidth":1600,"photoHeight":1067,"preview":"data:image/webp;base64,UklGRvYAAABXRUJQVlA4IOoAAAAwBgCdASo4ACUAPv1usVErJjSjqrgLApAfiWMAxvRGQsr/b5Zuc0KYDu78JozGqeS2N95vADe9GPkAAP6n3y+T/HkdhC0bX4NyNfjYQXJNjkzncUnRfLyQOveGx7WaNS25edGs4BOxeicrU/CDyH58HMErBvMdvEu+j5QQvFd/k27FmdiKTcTe/ky1SFcW0dfeTm58ZwKtouDIyp73hy7ka6kPBGhwXy6k3pjLdscuvRo7HRkn02MSYTWjcb4rOZ2ttDl2DzVN7GygbXxuDacWTdmo2R8FBXKEgeEFJ5AY8gc+TDsDYWoAAAA=","photoAlt":"A long covered ferry pier extends into the blue water of the harbour."},
  {"name":"Kobe","title":"Kobe","zh":"神户","code":"JP","country":"Japan","region":"Japan","regionZh":"日本","town":"Kobe","district":"Kobe, Japan","lat":34.6901,"lon":135.1955,"photo":"assets/travel/kobe.webp","photoWidth":1141,"photoHeight":1600,"preview":"data:image/webp;base64,UklGRgoCAABXRUJQVlA4IP4BAACQCgCdASooADgAPv1mrFGrJSQiqrv7AWAfiWQAtvwqBoq66/tIkODgyQAa/e0WJLVQp6Pn6a5Ag/ggFnjcjbEaeCH4rK8IHqWmwFjTuQgEwjlzYfNYmyEbvMXJDKgA/Ysv4hKHPmkqIXJn73xH5Z2TW7BBo47oKiUvyhlk6pRTPD/dG296ncJKEb+IxGo0BE+8o6yWhpHz6LfXOeGqJhxZDWMq02Z5xt1Jwire8cm1CVfITkx9yXsQmf0oJqn1XQDftlfx2GHnGn56xcTWpuPmL1UcFgc03ead62Bjap1gI+vw2Ni1UTjeqo00CH07gDO1kLkaJW2EJYgeuKs1ZS5zf6HAZ7cOoMqtXlrOsSSgRZxDaQb2JrcNKf24qzmniV8FMh2r4XzuGThEIVStr+MxmvUKcFCqJqm16GkOtA9pvu+yic0DL0X2X3oedRi/0hNNmwttaRD/qSA7ZMTDQH8MdmhlS2wgklAYN9EmkwD5ONaZDoOfyKQQ+AHwOPmWKLGENG3iJLd4EDx8sC9PDAgKi3vv9XvOsbtSzPkramg03gVYim2uagBLKfPFAETijcIgAbIH1cilKhbwQWPE7KiSMZ3QNIPB0NP6vYoCTan9LrO2AcDHX1HnFDSLnFPov6rWiiYVey3bjq8/2jJ/D3i/KeH5rjYywDjZKijpcAA=","photoAlt":"Wooden labels mark five cuts of marbled beef arranged on a narrow platter."},
  {"name":"Kyoto","title":"Kyoto","zh":"京都","code":"JP","country":"Japan","region":"Japan","regionZh":"日本","town":"Kyoto","district":"Kyoto, Japan","lat":35.0116,"lon":135.7681,"photo":"assets/travel/kyoto.webp","photoWidth":1067,"photoHeight":1600,"preview":"data:image/webp;base64,UklGRkYCAABXRUJQVlA4IDoCAAAwDACdASolADgAPv1kp08rJSMiMB1ZWWAfiWYAvNfajCjN4WbNmL8xtdyqFm4Cks1UPV0uURavsHxLie/o2263cIsTPr+0Y1skA9Te1UJusaWv2ubyavioDQxTCbrS7q+qqUZrC2ihD9bQANHVj8sBCu8l24YqIZWO4Ttcir2uxMC8KAL8hAbe8QfPSShOZ4QE9LO0fSpJBQu2GXvLmvsv6+hEO22al6FfsGTOaXoBGgkWD8EAiNv5MkLIq1pafmdwYB+TuseFZ6wK/DFjqTyozGUFITmdItaHf/f4WZGKSc/jnsgbNpkjVgpNpIWKCWpxmnlOhOSY3A0bzwD+gmPCRzcxwxNN8EIJrP/mr3HXAuzgUciqUr1jSEy1XuiZrT3nyFT/axdow1wmN22lmTVZBGfqCbBnLCqpBzXRGjbZyiZo+x0vS8aENSwP//WJ2b+LKGwT7HNLgjcPgP20H6/aXkO2zHFLF0gKoR5TCP7T8Q3CXKUZhooM43O4oGMTrk9SKnByx5knoNLH8ZZKgqocaeDMd7gNJHb+/s1vnuUf3bveZSnkHNXZzt2zoo/YNmfIFqAnUsjGbf/edXgR5z1K3mFaR4K0Kd7C1s86cxtYBhBQECuNnbawYwq1HqbP3z4NK69baz4cCqI4BUr+HvAlDei25e4TgBSlQONtPpHnjHyVUyM45wDDo/TBsiLR89rGC7R71NijsrZ0mNn6JnYfh/HK6tgKcT553GxcRjuIRWMOSs3ETnAAAAA=","photoAlt":"Sunlight catches the red and orange maple leaves beside a temple."},
  {"name":"Hakone","title":"Hakone","zh":"箱根","code":"JP","country":"Japan","region":"Japan","regionZh":"日本","town":"Hakone","district":"Hakone, Japan","lat":35.2324,"lon":139.1069,"photo":"assets/travel/hakone.webp","photoWidth":1600,"photoHeight":1067,"preview":"data:image/webp;base64,UklGRlYBAABXRUJQVlA4IEoBAADwCACdASo4ACUAPvFmrE6ppaSiMrJOYTAeCUAW7n9QaYqL09Y1NUjCCuNdijtOQxdeEBoQunOnslz9nhCFSydQGDqhhH5qZZRxM5oCcDmZTADW1uf4apkr2/11kfl8ACukynvyOdkoWXr1N2ZyF4zbsJKqQUK7D+fl3u+vBu92m+WM7jtd+kacF+L6Cy56ye2N41cMo9cNaXbej2i7LEDYBMWGJCibi0hGZzRWeBJ3zmDZc6bGL3YC7mENyPU+d9r+LIumnMo4W5plP3osbKy9tjVTHoey73eq/P4xJlBH5TswGwhAj1vjDUg+SP0BFe9Cu9mWl8R/OZx6+BHAIiuYpuhqYjQHVy+ZgjwUmLQYm5w0rAOSxHMZ0xfEc3/sxftPGALFkiq9fiWRsCVLSwDg/Zype5l5XfznFq1N28P1fnQP8rrSaOgAAAA=","photoAlt":"A red torii gate stands on the shore of Lake Ashi, with Mount Fuji beyond and a ship in the foreground."},
  {"name":"Tokyo","title":"Tokyo","zh":"东京","code":"JP","country":"Japan","region":"Japan","regionZh":"日本","town":"Tokyo","district":"Tokyo, Japan","lat":35.6762,"lon":139.6503,"photo":"assets/travel/tokyo.webp","photoWidth":1200,"photoHeight":1600,"preview":"data:image/webp;base64,UklGRqYBAABXRUJQVlA4IJoBAABwCQCdASoqADgAPv1ur1CrJiQnKrgMAWAfiWgAqSfajRvCJcqy8XmGgrRDCWRsBUqrW2Iu5Obd5lXYVspAUgyFpWvA0Ddux8vLVzgu48Kb7sFakAAA/vSbfB+TZvQphP6/RNgtZaxnCdfzWO9C0D7O/r6z5NNUJXWyCSUe2VQbRcRNfx+AjjhuqfyO4CVwakt4Cu4fNjpMMJMcltz8h/GwZHylyT/27G1NgtU2uwobjGS34m+De0TUbtZGV7q9gBivj/+XQEJ+A4L23dYwFuU3me1iPBXXF0hNOGjDqCY0BtUbkALK7RAziJvfIZ3t4P/nqRhMfqp3i8OhNXw21HlNOeZcihwxkmqG+21FDMjjgu6GcU0DzeqVwBGRCss11A8ruxNs4kJ8YA7cxTFO0nElHH8xMOU8eoWeHZ1pMyZ7siWPcsOV8V6cm7FD+/KjzAguIPXWE61fj1TEMemxdq/uSoNx3cDPL0tG8pZ3bPYFOYMAOukh6bgmQFe0H2tg07zTrjnz3dC9E9BvLAvtdKz+/6DR3lCYk4AAAA==","photoAlt":"Tokyo Tower glows orange and gold against the night sky."},
  {"name":"Mount Fuji","title":"Mount Fuji","zh":"富士山","code":"JP","country":"Japan","region":"Japan","regionZh":"日本","town":"Mount Fuji","district":"Mount Fuji, Japan","lat":35.3606,"lon":138.7274,"photo":"assets/travel/mount-fuji.webp","photoWidth":1600,"photoHeight":1067,"preview":"data:image/webp;base64,UklGRooBAABXRUJQVlA4IH4BAABQCQCdASo4ACUAPv14sFSrJyQxJXgLMiAfiWIAtSHA1/6TEzBVwO+xfyK/D6aQpLSNUGLUNi6TDvIuH9T2aVHsHYqnNYqaMpbLOdoZwxzjdyCdAAD+2cpECBI/DmCVj2P6FUDzd1J0lRnHzz67MFP/wRnTRQdrer+Ghjc1ISlqYa6N5EEi1JM1/ELBTFH7cPUCtpk+QJzRKQ7QAnB9OjpZzYe1JaOIYFFGmVpEQ2CiGVw99b8Igs6d6dAnIxLuzcfqmOn3CBAlxN6U1/Z6uS6rmmXQjs15cAIBlLSxEOzb4kZ8L6bEu2NIjpz3HK/lB0/0jx2Md1WMwormc/6gcnMt28dt7HFQn88WoT4Xnkhc4QyfSZhKffaWc2fvLh+BXSy2igOH8W7QpV1b++1UusLWrroD9w6BI+tkzP6D40Vb8F/AupzmprLOCq2bmc+OPVZun/uZvsGsi4Ts24o0+Ttj4oupFWDC2SKKFc093r/1MCQY2VU0mInOP5z3gAAA","photoAlt":"Maple leaves frame a view of Mount Fuji across Lake Kawaguchi."},
  {"name":"Shirahama","title":"Shirahama","zh":"白滨町","code":"JP","country":"Japan","region":"Japan","regionZh":"日本","town":"Shirahama","district":"Shirahama, Japan","lat":33.6781,"lon":135.3481,"photo":"assets/travel/shirahama.webp","photoWidth":1440,"photoHeight":960,"preview":"data:image/webp;base64,UklGRqYBAABXRUJQVlA4IJoBAADwCQCdASo4ACUAPv1qqlArJaOjLVZtsWAfiUAXjYG0MSMg4DgPzxxhuzLeMj5Vn8pz8hLY7HWFmpabZQIfXZiVbklmT298KDywZdaPCPS8nTVLVgOa6NEAAP6ua1n3jGoIqY4zJyJNLoh7NiVNQmQTTzmvqZW9/Whk2jfrUZzFVF/v1Ik5GK93X8Y2iZXOGWLM3qYouZnIj0hQ2OCuAqWkXeQ1uYEGGioORfBkAolCIjvu1S1Z6ziGWlrEcoQpDCvqahNGh/apYq/u7TCb1MxgAu9Ur7VNP+CK3XUsWrKxbAMhKozMrfD3biVNpe1tP4JUCCHccjkJ8vNU+it+9QRBf5yVNW6hvHt3OZvwP4Vu4XI32Z/jlQJqrphcQQXel6wGRmU/FQ+9UXNqPpZU01AjckQAK/1B3iW9DtjUIWpzg2C6uDb1pg5cKpDyHoq3Ijvhx6nBW1TWNcsFkFF9uPmHHy6A+34lERBg4N15+NfxwGTHYaPHrJ43Aq3dHaHYr8nPKbliq6PelQMhqnp73hEjGmzPTWA2RC9gAA==","photoAlt":"Waves break against the ledges below a sheer coastal cliff."},
  {"name":"Sapporo","title":"Sapporo","zh":"札幌","code":"JP","country":"Japan","region":"Japan","regionZh":"日本","town":"Sapporo","district":"Hokkaido, Japan","lat":43.0618,"lon":141.3545,"subgroup":"Hokkaido","subgroupZh":"北海道","photo":"assets/travel/sapporo.webp","photoWidth":1440,"photoHeight":960,"preview":"data:image/webp;base64,UklGRiwCAABXRUJQVlA4ICACAABQCwCdASo4ACUAPvFapE6ppKMiMr27MTAeCWIAwjv1vYK5639q7dyhEd+Z0emqdUx/l+7rCsoaoK83i7DfzOAxTdR445JEDBK2j9HI/cvDpYeS/tYxCuK2cEBvNUIgMMT7oQAA8n+82Lt1GSdwrZcLDHxB/neYpwHPbYcKiG07RnOX2m5c3RqV/dtNuJL/cmVdnRT3fRYuZ6OPHEvM4qfE8rllCcp9dajVQSltyX4OYVOLXegiZohX4Cg7F9SjPhaZZQWbHMzSKUTw9sXXEw9hi7tV9OOjnEzJFFSFadSogrB1Q1E9nPpr3s7HDGhNpOK4iIrapDzRM1rHifzpgj0cYqcKmas4BsHUigG+O/15VUMLUj5Af/g2ldg2u2BjtwgeJfpjBDL4sMmiAi4rQu4O5sGMNV/sAx18k8O85Le6e+97TBDeXV2bM1KJMr2h67hS7qdPIUA2FIGmK0ecrKYpXnHmmQgzysBXiAjktyMwIAhEig0rNcMqiCdS4Nn3EUch/jMJTS1eT6GFUhGxV47rTv9YbEDcMpk4U6RNzyTRfJ7VCNknZ0gJyW3u0Cy+UMc5Idh935Y/DNg8zMnvd9ZlxSfujTSkYLBS6YGTmW4Q0OWg68VUJLHwO0oYdIZv/k9IRGW/AF/9m3TXvPf9y2rSf6Qwx8tzlqJ29lA1ULreJ6ZSFxSwWJDCD732xMPEWJ6A2yXq41iWFVtkeXE092AA","photoAlt":"A streetlamp shines through snow-covered branches and red autumn leaves."},
  {"name":"Otaru","title":"Otaru","zh":"小樽","code":"JP","country":"Japan","region":"Japan","regionZh":"日本","town":"Otaru","district":"Hokkaido, Japan","lat":43.1907,"lon":140.9947,"subgroup":"Hokkaido","subgroupZh":"北海道","photo":"assets/travel/otaru.webp","photoWidth":1200,"photoHeight":1600,"preview":"data:image/webp;base64,UklGRgwCAABXRUJQVlA4IAACAAAwDACdASoqADgAPvVkqU6qpaOiMrbcyVAeiWYArDMRwCLVF1EoiWcSfiELWJJ9J1z9bQUGmRSc0BNeYRrfXFxzVqPvWNVBjGmy0+vUfUsY2aosqZH+AvDzujBn1IRIgP287Nv9/D/Z8RSAAP65DDOc8HMPpG/M0a/S/fsrO3cy84PRZamPwpZXWrSfVG4CYfc6ZxB+b4Qh2LDywFfzVXisPQ1z9jYCjAQgdAHng88SNiG9pLz0Zh6MPxjMkReQTbRAdbCLakXkCoNPcwbsYfmykKAIFU8ILsFwjTrSMOkXT9E6BORGIO4T/3kGPltDmF3Ku3Q619mH0kX6A4nde8IJatypI+uWlG2xnLIllroIqWdQCQQ5k4QHmBWvZ5Ts2G33aO8PuTqAHIc9lU770GBOguMomwz3Z3LEOmOl3sYoe8/34iTsgQkTVsELhm/JBesKzB36qh5F6LHlPoKawFq7jte6PvT7RYEG7A+noTWSKPDPXC0Z6Jpl+v9sW2zo2kNgk1kVGy9ClLRzafVvBtqXB17Y37FtT/0qLouUSqmcnoNAaaWbk8dN5kSuijPar46kPvhoCTW4hnmZTp/s2DIU5Caa56wTiPZm2zHIUu81vJv9wGIoEuKkHwR3Y7dcft3779CslvPMJqmHEjazeF5MrnDlnfVBh6nFqz8BSeAAAA==","photoAlt":"A cream-covered slice of cake topped with a strawberry sits on a LeTAO plate with ice cream."},
  {"name":"Asahikawa","title":"Asahikawa","zh":"旭川","code":"JP","country":"Japan","region":"Japan","regionZh":"日本","town":"Asahikawa","district":"Hokkaido, Japan","lat":43.7706,"lon":142.3649,"subgroup":"Hokkaido","subgroupZh":"北海道","photo":"assets/travel/asahikawa.webp","photoWidth":1200,"photoHeight":1600,"preview":"data:image/webp;base64,UklGRhwCAABXRUJQVlA4IBACAADwCwCdASoqADgAPv1wrVErJqQirVZqSWAfiWYAuUGUGFj400G6XFewtIqLxW9hM/6ONWWj6aoMkQb5139Hag+cZ22lYZyHRGuJzelM1wKqYStZGHEqXUji9rxyS25Ym0e3g8hAud/TAAD+++DjwN3PrH23ItY066scXf3TUj8lwoqGBWhbXHXQLC0kwrj26Zimm3Nnlp7vk6ejM5zCF0XgXr3eJYzjHQSIQe/Ne6FB5sSrjmLRoUkUrtIzyQVctltoIDUh0LoN7i/o/EOCJfd+N4evTe0Rx//i5Jcc9gs2i8jffKDh2fvNO7M6H6YfdU/bSG1hRWtim+C0GOZmvPUWffI5NTOmC06VfU8UKYctJGnIG6zT4kjf1cnjgnDXIox0ZXQLTcndHl/suEAyzXVva5WIWwCmQSQb/DRCZGByjPK0MgLDRFyfvM/7qF89t2l1witD6wpFVDiCM7mwStggDstVj3u9oFlAa6PUqgD8wE+eQVhkVbu6dN6bUsNdXUOhmY3ajk9m1f2Vkd2xuyQAdgqGQzALvugbmLLCQXkmg4WUDdurqKb7YtnEf+8ufOCapxtqVVjxBsFdas7eRPceJnJVfZyquZQWJdNiCcOMXHm8B1lFuHKM7vdtRsreWtpf8WBo8yhSLgZt7iYfh14jEQe7qI7/8wlNIaYM5WB3pd3+y/w8es5Pec5gzf8EOAA=","photoAlt":"A tall Christmas light display glows blue and white outside the shopping centre."},
  {"name":"Biei","title":"Biei","zh":"美瑛","code":"JP","country":"Japan","region":"Japan","regionZh":"日本","town":"Biei","district":"Hokkaido, Japan","lat":43.5883,"lon":142.4669,"subgroup":"Hokkaido","subgroupZh":"北海道","photo":"assets/travel/biei.webp","photoWidth":1440,"photoHeight":960,"preview":"data:image/webp;base64,UklGRuQBAABXRUJQVlA4INgBAABwCgCdASo4ACUAPv18rVMrKCOiqBqpyWAfiUAWI/ttLrILMwOtDYpCbYFiowYoHe6BWzGfCQ5cEV2hFuI9Rj3/GdK2P86bzPkMaI+GzCn1DkzpbGRdaPwkou/dAAD1oAJmIyH5T2LnDdPw3g623JksLXD+KHGEvVuYT8V+Iyt37gFoTDVSGMo/aolm5SoZOCwfLqQFrjsCNbAvtlEzfy0siSyKDRgwVyv1dTSTyAAE/aaHYLMCw2v/E2yb0oMRUAMgsV8Tj9QMxJEu+LKsusSPPvnvECbyYzwIQy5HHLxXIyTaL0sPZpuqKf/LI7FDD+rz6Ob0ep6wdVQ/Sj8+M4Za3mpXCxa7Gi54Spaq77rFXlZThDtiV52Zj3LOMxYEh8l4Hh/Gd9lcGvEOFSV+PcGpHWELmNhJHZTvz/N1b43X3WX38rp+VX6Z0qGKZrYU0ggUozGmALgV2mrpw7Fm176sJ1e7XErdSwhta+GJaONn7J3w3WjOIddP7apmSs2ldl/xEzIyS5zY1/UVtvpKVUW9lc3U8/u9zu8wLl4CDdlEIsqNlESRlRIqXy5zE4lwgjJRUlsgjfNEKWl3muy5dKlMe6BJL1yoY8skcAV8w8RMpuxADBsO8sAA","photoAlt":"Snow covers the rooftops, fields and distant mountain range under a clear blue sky."}
];

const $ = id => document.getElementById(id);
const svgNS = "http://www.w3.org/2000/svg";
function svg(tag, attrs, parent) {
  const node = document.createElementNS(svgNS, tag);
  for (const [key,value] of Object.entries(attrs)) node.setAttribute(key,value);
  if(parent) parent.append(node);
  return node;
}
const limit = (n,min=0,max=1) => Math.min(max,Math.max(min,n));
const ease = t => t*t*(3-2*t);
const radians = Math.PI/180;
const mercator = lat => -Math.log(Math.tan(Math.PI/4+lat*radians/2))/radians;
const indexText = i => String(i+1).padStart(2,"0");
// Keep neighboring places in the nearest copy of the world map.
// This makes the Pacific crossing continuous at the international date line.
const points = stops.reduce((result, s) => {
  const previous = result[result.length - 1];
  const x = previous ? s.lon + 360 * Math.round((previous.x - s.lon) / 360) : s.lon;
  result.push({x, y:mercator(s.lat)});
  return result;
}, []);
$("journey").style.height = (100 + (stops.length - 1) * 110) + "svh";
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
const mobile = window.matchMedia("(max-width:720px)");
const map = $("atlas");
const camera = $("camera");
const trails = [];
const regionRail = $("region-rail");
const regionStops = new Map();
const regionButtons = [];
const placeButtons = [];
const placeGroups = new Map();
const placeSubgroups = new Map();
const markerNodes = [];
const footprintNodes = [];
const textNodes = [];
let width=0, height=0, active=-1, request=0;
const countryLabels=[
 ["UNITED STATES",-99,39,1],["CANADA",-108,55,1],["North Pacific Ocean",-159,29,3],["South Pacific Ocean",-150,-25,3],["SWITZERLAND",8.2,46.8],["MALAYSIA",102.5,4.5],["SINGAPORE",103.82,1.35],["TAIWAN",121,23.7],
 ["FRANCE",1.4,46.4],["GERMANY",10.8,51.6],["ITALY",12.9,43.1],["SPAIN",-3.4,40.2],["PORTUGAL",-8,39.6],["CZECHIA",15.6,49.75],["AUSTRIA",14,47.3],["BELGIUM",4.65,50.7],["POLAND",19,52.4],["HUNGARY",19.2,47.1],["ROMANIA",25,45.8],["SCOTLAND",-4.6,56.6],["IRELAND",-8.2,53.2],["NORWAY",9,61],["SWEDEN",15,62],["DENMARK",9.6,56.3],["GREECE",22,39],["TÜRKIYE",34,39],["UKRAINE",31,49],["NORTH AFRICA",9,29,1],["Central Asia",68,44,1],["INDIA",78,22],["MONGOLIA",102,46],["CHINA",104.3,35],["SOUTH KOREA",127.5,36.8],["JAPAN",139.7,37.3],["VIETNAM",108,14.8],["THAILAND",101.2,16.3],["CAMBODIA",105,12.5],["LAOS",103,19.2],["MYANMAR",95,21],["INDONESIA",115,-7],["AUSTRALIA",134,-25,1],["NEW ZEALAND",170,-43],["TASMANIA",146.9,-42.1],["Atlantic Ocean",-19,46,3],["North Sea",2,55.7,3],["Mediterranean Sea",7.2,38.8,3],["Sea of Japan",134.9,39.6,3],["Pacific Ocean",156,25,3],["Bay of Bengal",89,14.7,3],["Gulf of Thailand",101.8,10,3],["Indian Ocean",91,-17,3],["Tasman Sea",155.2,-39.8,3],["Great Australian Bight",132,-34.5,3]
];
for(const [name,lon,lat,type] of countryLabels){
  const node=svg("text",{"text-anchor":"middle","font-family":type===3?"Georgia,serif":"Arial,sans-serif","font-style":type===3?"italic":"normal","letter-spacing":type===3?".075em":".18em",fill:type===3?"#457a7a":"#487061"},$("labels"));
  node.textContent=name;
  textNodes.push({node,x:lon,y:mercator(lat),type:type||0});
}

// Three flat color planes echo the mountain illustration on the home page.
function ridge(start,end,count,seed) {
  let face = "", shadow = "", snow = "";
  for (let i = 0; i < count; i++) {
    const t = i / (count - 1);
    const x = start[0] + (end[0] - start[0]) * t + .13 * Math.sin((i + seed) * 12.19);
    const lat = start[1] + (end[1] - start[1]) * t + .19 * Math.sin(i * 2.3 + seed);
    const y = mercator(lat);
    const h = .16 + .14 * (1 + Math.sin(i * 2.49 + seed));
    const w = h * .84;
    const peak = y - h;
    face += `M ${x-w} ${y} L ${x} ${peak} L ${x+w} ${y} Z `;
    shadow += `M ${x} ${peak} L ${x+w} ${y} H ${x} Z `;
    snow += `M ${x-w*.37} ${peak+h*.37} L ${x} ${peak} l ${w*.38} ${h*.38} l ${-w*.23} ${-h*.06} l ${-w*.13} ${h*.12} l ${-w*.06} ${-h*.11} Z `;
  }
  for (const [d, fill] of [[face,"#78bcb0"],[shadow,"#54a79e"],[snow,"#fff0cc"]]) {
    svg("path", {d, fill, opacity:".93"}, $("mountains"));
  }
}
[[[5.8,44.9],[7.2,45.9],10,1],[[7.1,45.8],[13.6,47.1],27,2],[[7.2,46.12],[12.9,47.38],24,3],[[-1,42.8],[2.7,42.5],18,7],[[10,44.3],[14.4,41.1],20,4],[[75,34.7],[97,28.3],44,7],[[137.2,35.4],[138.2,36.8],11,6],[[98.4,18.5],[98.9,15],11,8],[[145.6,-37.7],[148,-36.4],17,5]].forEach(args=>ridge(...args));

// Repeat the existing illustration rather than changing its artwork.
for (const shift of [-360, 360]) {
  const landCopy = svg("use", {href:"#land", x:shift});
  $("land").parentNode.insertBefore(landCopy, $("land").nextSibling);
  camera.insertBefore(svg("use", {href:"#mountains", x:shift}), $("journey-lines"));
}
const gridPlane = $("land").parentNode.querySelector("rect");
gridPlane.setAttribute("x", -540);
gridPlane.setAttribute("width", 1080);

for(let i=0;i<points.length-1;i++){
  const a=points[i],b=points[i+1], dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);
  const curve=.105;
  const mid={x:(a.x+b.x)/2+Math.sign(dx||1)*dy*curve,y:(a.y+b.y)/2-Math.abs(dx)*curve};
  const path="M"+a.x+" "+a.y+" Q"+mid.x+" "+mid.y+" "+b.x+" "+b.y;
  const guide=svg("path",{d:path,fill:"none",stroke:"#578778","stroke-opacity":".65","stroke-width":"1.1","stroke-dasharray":"2 6","vector-effect":"non-scaling-stroke"},$("journey-lines"));
  const ink=svg("path",{d:path,fill:"none",stroke:"#b2593d","stroke-opacity":".6","stroke-width":"1.45","vector-effect":"non-scaling-stroke",pathLength:"1","stroke-dasharray":"1 1"},$("journey-lines"));
  const bounds = {left:Math.min(a.x,mid.x,b.x), right:Math.max(a.x,mid.x,b.x),
    top:Math.min(a.y,mid.y,b.y), bottom:Math.max(a.y,mid.y,b.y)};
  trails.push({a,b,mid,d,guide,ink,bounds,length:guide.getTotalLength()});
}
for(let i=0;i<72;i++) footprintNodes.push(svg("use",{href:"#boot"},$("steps")));
for(const [i,s] of stops.entries()){
  const group=svg("g",{},$("pins"));
  const halo=svg("circle",{r:13,fill:"#fff3d4","fill-opacity":".78",stroke:"#cf6742","stroke-opacity":".68","stroke-width":1},group);
  const dot=svg("circle",{r:5.8,fill:"#ac5237",stroke:"#fff7db","stroke-width":1.8},group);
  const tag=svg("g",{},group);
  const rect=svg("rect",{x:16,y:-12,height:25,rx:2,fill:"#fff9e7","fill-opacity":".96",stroke:"#83ab99","stroke-width":.8},tag);
  const label=svg("text",{x:24,y:5,fill:"#174e4c","font-family":"Georgia,serif","font-size":15,"font-style":"italic"},tag);
  label.textContent=s.town;rect.setAttribute("width",label.getComputedTextLength()+17);
  markerNodes.push({group,halo,dot,tag});
  if (!placeGroups.has(s.region)) {
    const item = document.createElement("li");
    const details = document.createElement("details");
    const summary = document.createElement("summary");
    const names = document.createElement("span");
    const heading = document.createElement("strong");
    const translation = document.createElement("small");
    const amount = document.createElement("span");
    const list = document.createElement("ol");
    details.className = "route-group";
    details.open = placeGroups.size === 0;
    names.className = "route-group-name";
    heading.textContent = s.region;
    translation.textContent = s.regionZh;
    translation.lang = "zh-CN";
    names.append(heading, translation);
    amount.className = "route-group-count";
    const total = stops.filter(place => place.region === s.region).length;
    amount.textContent = total + " places";
    summary.append(names, amount);
    details.append(summary, list);
    item.append(details);
    $("route-list").append(item);
    placeGroups.set(s.region, {details, list});
  }
  let list = placeGroups.get(s.region).list;
  if (s.subgroup) {
    const key = s.region + "/" + s.subgroup;
    if (!placeSubgroups.has(key)) {
      const item = document.createElement("li");
      const heading = document.createElement("h3");
      const translated = document.createElement("span");
      const children = document.createElement("ol");
      item.className = "route-subgroup";
      heading.textContent = s.subgroup + " ";
      translated.textContent = s.subgroupZh;
      translated.lang = "zh-CN";
      heading.append(translated);
      item.append(heading, children);
      list.append(item);
      placeSubgroups.set(key, children);
    }
    list = placeSubgroups.get(key);
  }
  const li = document.createElement("li");
  const indexBtn = document.createElement("button");
  const number = document.createElement("small");
  const name = document.createElement("span");
  const translated = document.createElement("small");
  indexBtn.type = "button";
  indexBtn.className = "index-stop";
  indexBtn.dataset.stopIndex = String(i);
  number.textContent = indexText(i);
  number.setAttribute("aria-hidden", "true");
  name.className = "index-place-name";
  name.textContent = s.name;
  translated.textContent = s.zh;
  translated.lang = "zh-CN";
  name.append(translated);
  indexBtn.append(number, name);
  li.append(indexBtn);
  list.append(li);
  placeButtons.push(indexBtn);
  indexBtn.onclick = () => {$("index-dialog").close(); jump(i)};
  if (!regionStops.has(s.region)) {
    regionStops.set(s.region, regionButtons.length);
    const button = document.createElement("button");
    const label = document.createElement("span");
    button.type = "button";
    button.className = "region-tick";
    button.setAttribute("aria-label", "Go to " + s.region);
    label.className = "region-label";
    label.textContent = s.region;
    button.append(label);
    button.onclick = () => jump(i);
    regionRail.append(button);
    regionButtons.push(button);
  }
}
const leading=svg("g",{},$("pins"));
svg("circle",{r:6.5,fill:"#ac5237",stroke:"#fff7db","stroke-width":2.3},leading);
function pointAt(t,leg){
  const u=1-t;
  return {x:u*u*leg.a.x+2*u*t*leg.mid.x+t*t*leg.b.x,y:u*u*leg.a.y+2*u*t*leg.mid.y+t*t*leg.b.y};
}
function onScreen(node,visible){node.style.display=visible?"":"none"}
const photoSpace = $("travel-photo");
const postcard = $("postcard");
const photoCache = new Map();
let photoTimer;
let shownPhotoURL = "";

function photoURL(stop) {
  if (!stop?.photo || !stop.preview) return stop?.photo || "";
  // Match the postcard's width and height limits. Two image pixels per CSS
  // pixel keep even small, high-density phone screens sharp.
  const phone = mobile.matches;
  const slot = Math.min(
    phone ? Math.min(innerWidth - 76, 500) : Math.min(innerWidth * .44, 660),
    (stop.photoWidth / stop.photoHeight) * Math.min(innerHeight * (phone ? .35 : .53), phone ? 310 : 495)
  );
  const pixels = slot * Math.min(devicePixelRatio || 1, 2);
  return pixels <= 832 || navigator.connection?.saveData
    ? stop.photo.replace(/\.webp$/, "-832.webp") : stop.photo;
}

function preparePhoto(stop, url, priority) {
  let entry = photoCache.get(url);
  if (entry) {
    photoCache.delete(url);
    photoCache.set(url, entry);
    if (priority === "high") entry.image.fetchPriority = "high";
    return entry;
  }
  const image = new Image();
  image.alt = stop.photoAlt || stop.title;
  image.decoding = "async";
  image.fetchPriority = priority;
  entry = {image, loaded:false};
  photoCache.set(url, entry);
  entry.ready = new Promise(resolve => {
    image.onload = async () => {
      // A load and a decode can finish in different frames.
      try { await image.decode(); } catch { /* A loaded image can still be drawn. */ }
      entry.loaded = image.naturalWidth > 0;
      resolve(entry.loaded);
    };
    image.onerror = () => {
      if (url !== stop.photo && image.getAttribute("src") !== stop.photo) {
        image.src = stop.photo;
      } else {
        if (photoCache.get(url) === entry) photoCache.delete(url);
        resolve(false);
      }
    };
    image.src = url;
  });
  if (photoCache.size > 7) photoCache.delete(photoCache.keys().next().value);
  return entry;
}

async function loadPostcard(i, direction) {
  const stop = stops[i];
  const url = photoURL(stop);
  const stillCurrent = () => active === i && !document.getElementById("travel").hidden && shownPhotoURL === url;
  if (!url || !stillCurrent()) return;
  const entry = preparePhoto(stop, url, "high");
  if (!entry.loaded && !await entry.ready) return;
  if (!stillCurrent()) return;
  if (photoSpace.firstElementChild !== entry.image) photoSpace.replaceChildren(entry.image);
  if (!stop.photoWidth) postcard.style.setProperty("--photo-ratio", entry.image.naturalWidth / entry.image.naturalHeight);
  const connection = navigator.connection;
  if (connection?.saveData || /(^|-)2g$/.test(connection?.effectiveType || "")) return;
  // Sequential warm-up keeps the visible photograph first in line.
  for (const offset of [direction, direction * 2, -direction]) {
    const neighbor = stops[i + offset];
    const nextURL = photoURL(neighbor);
    if (!stillCurrent()) break;
    if (nextURL) await preparePhoto(neighbor, nextURL, "low").ready;
  }
}

function displayPostcard(i, direction, immediately) {
  clearTimeout(photoTimer);
  const stop = stops[i];
  const url = photoURL(stop);
  const cached = photoCache.get(url);
  const sameStop = photoSpace.dataset.stop === String(i);
  photoSpace.dataset.stop = String(i);
  shownPhotoURL = url;
  if (stop.photoWidth) postcard.style.setProperty("--photo-ratio", stop.photoWidth / stop.photoHeight);
  else postcard.style.removeProperty("--photo-ratio");
  if (cached?.loaded) {
    photoSpace.replaceChildren(cached.image);
  } else if (!sameStop) {
    if (stop.preview) {
      const preview = new Image();
      preview.alt = stop.photoAlt || stop.title;
      preview.src = stop.preview;
      photoSpace.replaceChildren(preview);
    } else {
      photoSpace.replaceChildren();
    }
  }
  if (immediately || cached) loadPostcard(i, direction);
  else photoTimer = setTimeout(() => loadPostcard(i, direction), 85);
}

function viewBox(){
  const box=map.getBoundingClientRect();width=box.width;height=box.height;
  map.setAttribute("viewBox","0 0 "+width+" "+height);
  if (width && height && active >= 0 && (photoURL(stops[active]) !== shownPhotoURL || !photoCache.get(shownPhotoURL)?.loaded)) {
    displayPostcard(active, 1, true);
  }
  schedule();
}
function scrollAmount(){return Math.max(1,$("journey").offsetHeight-document.documentElement.clientHeight)}
// The first and last entries each have a short stationary viewing interval.
function jump(i){
  const destinationURL = photoURL(stops[i]);
  if (destinationURL) preparePhoto(stops[i], destinationURL, "high");
  const y=scrollAmount()*(i===0?0:i===stops.length-1?1:(i+.12)/(stops.length-1));
  window.scrollTo({top:y,behavior:reduced.matches?"instant":"smooth"});
}
function showStop(i){
  const previous = active;
  const s=stops[i];active=i;
  $("region").textContent=s.region;$("count").textContent="Stop "+indexText(i)+" of "+indexText(stops.length-1);
  $("place").textContent=s.title;
  displayPostcard(i, i >= previous ? 1 : -1, previous < 0);
  $("coords").textContent=Math.abs(s.lat).toFixed(2)+"° "+(s.lat<0?"S":"N")+"  ·  "+Math.abs(s.lon).toFixed(2)+"° "+(s.lon<0?"W":"E");
  $("hint").textContent=i===stops.length-1?"Scroll back to revisit":"Scroll to travel";
  placeButtons.forEach((button, index) => {
    if (index === i) button.setAttribute("aria-current", "location");
    else button.removeAttribute("aria-current");
  });
  const currentRegion = regionStops.get(s.region);
  regionButtons.forEach((button, index) => {
    if (index === currentRegion) button.setAttribute("aria-current", "step");
    else button.removeAttribute("aria-current");
    button.classList.toggle("visited", index < currentRegion);
  });
  const chapter = document.querySelector("#travel .chapter");
  chapter.classList.remove("change-text");
  void chapter.clientWidth;
  chapter.classList.add("change-text");
}
function render(){
  request=0;if(!width||!height)return;
  const progress=limit(window.scrollY/scrollAmount())*(stops.length-1);
  const legIndex=Math.min(Math.floor(progress),trails.length-1);
  const fraction=progress-legIndex;
  let t=ease(limit((fraction-.23)/.63));
  if(reduced.matches)t=t<.5?0:1;
  const stopIndex=legIndex+(t>=.52?1:0);
  if(stopIndex!==active)showStop(stopIndex);
  const fromRegion = regionStops.get(stops[legIndex].region);
  const toRegion = regionStops.get(stops[legIndex + 1].region);
  const completed = (fromRegion + (toRegion - fromRegion) * t) / Math.max(1, regionButtons.length - 1);
  regionRail.style.setProperty("--completed", completed.toFixed(4));
  const leg=trails[legIndex], p=pointAt(t,leg), small=mobile.matches;
  const scale0=small?Math.min(width/22,height/27):Math.min(width/45,height/25);
  const overview=Math.min(scale0,(small?width*.9:width*.72)/Math.max(leg.d,1));
  const zoom=1-Math.pow(Math.abs(2*t-1),2);
  const scale=scale0*Math.pow(overview/scale0,zoom);
  const anchorX=width*(small?.43:.345), anchorY=height*(small?.365:.585);
  const x=anchorX-p.x*scale,y=anchorY-p.y*scale;
  camera.setAttribute("transform","translate("+x+" "+y+") scale("+scale+")");
  const moving=t>.015&&t<.985;
  trails.forEach((route,n)=>{
    const covered=n<legIndex?1:n===legIndex?t:0;
    onScreen(route.guide,n===legIndex && t<.995 || n===legIndex+1 && t>.995);
    onScreen(route.ink,covered>0);
    route.ink.setAttribute("stroke-dashoffset",1-covered);
  });
  let used=0;
  // Stamp alternating left and right prints at even screen intervals.
  for(let n=legIndex;n>=0 && used<footprintNodes.length;n--){
    const route=trails[n], covered=n===legIndex?t:1;
    const bounds = route.bounds;
    if (x + bounds.right * scale < 0 || x + bounds.left * scale > width ||
        y + bounds.bottom * scale < 0 || y + bounds.top * scale > height) continue;
    const current=route.length*covered,spacing=15/scale;
    const finalStamp=Math.floor((current-.12/scale)/spacing);
    for(let j=finalStamp;j>=1 && used<footprintNodes.length;j--){
      const dist=j*spacing,q=route.guide.getPointAtLength(dist);
      const px=x+q.x*scale,py=y+q.y*scale;
      if(px<0||px>width||py<0||py>height)continue;
      const next=route.guide.getPointAtLength(Math.min(dist+.025,route.length));
      const angle=Math.atan2(next.y-q.y,next.x-q.x);
      const side=j%2?1.85:-1.85,stamp=footprintNodes[used++];
      onScreen(stamp,true);
      stamp.setAttribute("transform","translate("+(px-Math.sin(angle)*side)+" "+(py+Math.cos(angle)*side)+") rotate("+(angle/radians+90)+") scale(.7)");
    }
  }
  for(let j=used;j<footprintNodes.length;j++)onScreen(footprintNodes[j],false);
  textNodes.forEach(({node,x:lx,y:ly,type})=>{
    const wrappedLongitude = lx + 360 * Math.round((p.x - lx) / 360);
    const px=x+wrappedLongitude*scale,py=y+ly*scale;
    const nearPin=Math.abs(px-anchorX)<(small?68:85) && Math.abs(py-anchorY)<24;
    const show=px>-45&&px<width+40&&py>0&&py<height&&!nearPin&&(scale>10||type===1||type===3);
    onScreen(node,show);if(!show)return;
    node.setAttribute("x",px);node.setAttribute("y",py);
    node.setAttribute("font-size",type===3?(small?13:16):type===1?14:(small?9.5:11.3));
  });
  markerNodes.forEach(({group,halo,dot,tag},i)=>{
    const pos=points[i],visited=i<=legIndex||i===legIndex+1&&t>.015;
    const px=x+pos.x*scale,py=y+pos.y*scale;
    const visible=visited&&px>=-15&&px<width+15&&py>=-15&&py<height+15;
    onScreen(group,visible);if(!visible)return;
    const selected=i===active&&!moving;
    onScreen(halo,selected);onScreen(tag,selected);
    dot.setAttribute("r",selected?5.8:3.4);
    group.setAttribute("transform","translate("+px+" "+py+")");
  });
  onScreen(leading,moving);leading.setAttribute("transform","translate("+anchorX+" "+anchorY+")");
}
function schedule(){if(!request)request=requestAnimationFrame(render)}
$("open-index").onclick = () => {
  const dialog = $("index-dialog");
  if (dialog.open) dialog.close();
  else {
    const selected = Math.max(0, active);
    placeGroups.get(stops[selected].region).details.open = true;
    dialog.show();
    $("open-index").setAttribute("aria-expanded", "true");
    requestAnimationFrame(() => {
      const button = placeButtons[selected];
      button.focus({preventScroll:true});
      const offset = button.getBoundingClientRect().top - dialog.getBoundingClientRect().top;
      if (offset < 80 || offset > dialog.clientHeight - 80) dialog.scrollTop += offset - 80;
    });
  }
};
$("index-dialog").addEventListener("close", () => $("open-index").setAttribute("aria-expanded", "false"));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && $("index-dialog").open) {
    $("index-dialog").close();
    $("open-index").focus({preventScroll:true});
  }
});
document.querySelectorAll("[data-close]").forEach(b=>b.onclick=()=>b.closest("dialog").close());
document.querySelectorAll("dialog").forEach(d=>d.addEventListener("click",evt=>{if(evt.target===d){const r=d.getBoundingClientRect();if(evt.clientX<r.left||evt.clientX>r.right||evt.clientY<r.top||evt.clientY>r.bottom)d.close()}}));
window.addEventListener("scroll",schedule,{passive:true});new ResizeObserver(viewBox).observe(map);
reduced.addEventListener("change",schedule);viewBox();
