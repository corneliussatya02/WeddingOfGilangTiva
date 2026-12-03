(globalThis["webpackChunk_canva_web"] =
  globalThis["webpackChunk_canva_web"] || []).push([
  [74934],
  {
    /***/ 658499: function (_, __, __webpack_require__) {
      __webpack_require__.n_x = __webpack_require__.n;
      const __web_req__ = __webpack_require__;
      __web_req__(646335);
      __web_req__(513791);
      globalThis._5f74ec40302898c5a55451c9fbd04240 =
        globalThis._5f74ec40302898c5a55451c9fbd04240 || {};
      (function (__c) {
        var Nwe = __webpack_require__(719871),
          Owe = Nwe.Fragment,
          c4 = Nwe.jsx,
          Pwe = Nwe.jsxs;
        var Qwe = __webpack_require__(232793).PA;
        var Rwe = __webpack_require__(84295).useId;
        var Swe = Qwe(function ({
          element: a,
          uA: b,
          zy: c,
          editable: d,
          s$: e,
        }) {
          var f = a.C.Va.toArray();
          d ||
            (f = __c.w2d(
              f,
              { width: a.C.width, height: a.C.height, units: 4 },
              __c.kf.direction,
            ));
          return c4(Owe, {
            children: f.map((g) => {
              g = a.he(g);
              return c4(
                c,
                { element: g, config: b, editable: d, s$: e },
                g.C.id,
              );
            }),
          });
        });
        Qwe(function (a) {
          var b = a.Lk,
            c = b.id,
            d = b.role,
            e = b.Sp,
            f = b.state,
            g = b.description,
            h = b.name;
          b = b.hidden;
          var k = Rwe();
          return Pwe("div", {
            id: c,
            role: d,
            ...__c.Rs(),
            "aria-roledescription": e,
            "aria-label": h,
            "aria-describedby": k,
            "aria-hidden": b || void 0,
            children: [
              c4("div", {
                id: k,
                children: __c.Dw(Object.values({ ...f, ...g })),
              }),
              c4(Swe, { ...a }),
            ],
          });
        });
        var Twe = class {
          description(a, b) {
            b = b.Va.count();
            return {
              ...a.description,
              elements: __c.Cc("yNO6Ww", [b]),
              Ifd: __c.K("ZpUBgQ"),
            };
          }
          constructor() {
            this.createNode = (a, b) => {
              b = b.C;
              return {
                ...a,
                type: 5,
                name: __c.K("xc+QRw"),
                role: "group",
                description: this.description(a, b),
              };
            };
          }
        };
        __c.C9a = {
          $tc: function ({ gg: a, Rk: b }) {
            var c = b.zy,
              d = a.uA.ah;
            a.du.Hw.ZJa = new Twe().createNode;
            d.ZU = (e) => c4(Swe, { ...e, uA: d, zy: c });
          },
        };
      }).call(globalThis, globalThis._5f74ec40302898c5a55451c9fbd04240);
    },
  },
]);
