window.__require = function t(e, i, n) {
    function o(s, a) {
        if (!i[s]) {
            if (!e[s]) {
                var h = s.split("/");
                if (h = h[h.length - 1],
                !e[h]) {
                    var r = "function" == typeof __require && __require;
                    if (!a && r)
                        return r(h, !0);
                    if (c)
                        return c(h, !0);
                    throw new Error("Cannot find module '" + s + "'")
                }
                s = h
            }
            var u = i[s] = {
                exports: {}
            };
            e[s][0].call(u.exports, function(t) {
                return o(e[s][1][t] || t)
            }, u, u.exports, t, e, i, n)
        }
        return i[s].exports
    }
    for (var c = "function" == typeof __require && __require, s = 0; s < n.length; s++)
        o(n[s]);
    return o
}({
    AngryBird_history_item: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "cb9e5TUbrlHrp4F0Oa21Pvd", "AngryBird_history_item"),
        cc.Class({
            extends: cc.Component,
            properties: {
                time: cc.Label,
                phien: cc.Label,
                cuoc: cc.Label,
                win: cc.Label
            }
        }),
        cc._RF.pop()
    }
    , {}],
    AngryBird_history: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "0f89dKGp89FS4A0zk0h6nwz", "AngryBird_history");
        var n = t("Helper");
        cc.Class({
            extends: cc.Component,
            properties: {
                page: cc.Prefab,
                content: cc.Node,
                cointRed: cc.Node,
                cointXu: cc.Node,
                red: !0
            },
            onLoad: function() {
                var t = this
                  , e = cc.instantiate(this.page);
                e.y = -275,
                this.node.addChild(e),
                this.page = e.getComponent("Pagination"),
                this.page.init(this),
                Promise.all(this.content.children.map(function(t) {
                    return t.getComponent("AngryBird_history_item")
                })).then(function(e) {
                    t.content = e
                })
            },
            onEnable: function() {
                this.get_data()
            },
            onDisable: function() {},
            get_data: function() {
                var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
                cc.RedT.send({
                    g: {
                        angrybird: {
                            log: {
                                red: this.red,
                                page: t
                            }
                        }
                    }
                })
            },
            changerCoint: function() {
                this.red = !this.red,
                this.cointRed.active = !this.cointRed.active,
                this.cointXu.active = !this.cointXu.active,
                this.get_data()
            },
            onData: function(t) {
                this.page.onSet(t.page, t.kmess, t.total),
                Promise.all(this.content.map(function(e, i) {
                    var o = t.data[i];
                    void 0 !== o ? (e.node.active = !0,
                    e.time.string = n.getStringDateByTime(o.time),
                    e.phien.string = o.id,
                    e.cuoc.string = n.numberWithCommas(o.bet),
                    e.win.string = n.numberWithCommas(o.win)) : e.node.active = !1
                }))
            },
            reset: function() {
                Promise.all(this.content.map(function(t) {
                    t.active = !1
                }))
            }
        }),
        cc._RF.pop()
    }
    , {
        Helper: "Helper"
    }],
    AngryBird_top: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "35ab39NsE9AhaEAoAbzTFqx", "AngryBird_top");
        var n = t("Helper");
        cc.Class({
            extends: cc.Component,
            properties: {
                item: cc.Prefab,
                content: cc.Node,
                cointRed: cc.Node,
                cointXu: cc.Node,
                red: !0
            },
            onEnable: function() {
                this.get_data()
            },
            get_data: function() {
                arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                cc.RedT.send({
                    g: {
                        angrybird: {
                            top: this.red
                        }
                    }
                })
            },
            changerCoint: function() {
                this.red = !this.red,
                this.cointRed.active = !this.cointRed.active,
                this.cointXu.active = !this.cointXu.active,
                this.get_data()
            },
            onData: function(t) {
                this.content.removeAllChildren();
                var e = this;
                Promise.all(t.map(function(t, i) {
                    var o = cc.instantiate(e.item)
                      , c = o.getComponent("VQRed_history_item");
                    c.time.string = n.getStringDateByTime(t.time),
                    c.phien.string = t.name,
                    c.cuoc.string = n.numberWithCommas(t.bet),
                    c.line.string = n.numberWithCommas(t.win),
                    c.win.string = 2 == t.type ? "N\u1ed5 H\u0169" : "Th\u1eafng l\u1edbn",
                    o.children[0].active = !(1 & i),
                    e.content.addChild(o)
                }))
            }
        }),
        cc._RF.pop()
    }
    , {
        Helper: "Helper"
    }],
    "AngryBirds-itemR": [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "778daCpzslOUbNzvpIkVWDh", "AngryBirds-itemR"),
        cc.Class({
            extends: cc.Component,
            properties: {
                icon: cc.Sprite
            },
            init: function(t) {
                this.RedT = t
            },
            random: function() {
                var t = arguments.length > 0 && void 0 !== arguments[0] && arguments[0]
                  , e = ~~(4 * Math.random());
                return this.setIcon(e),
                t && (this.data = e),
                e
            },
            setIcon: function(t) {
                var e = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                this.icon.spriteFrame = 0 == t ? this.RedT.icons[0] : this.RedT.iconsX[t - 1],
                e && (this.data = t)
            }
        }),
        cc._RF.pop()
    }
    , {}],
    "AngryBirds-item": [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "efa70M1TdBLHa9pSAAOj37L", "AngryBirds-item"),
        cc.Class({
            extends: cc.Component,
            properties: {
                icon: cc.Sprite
            },
            init: function(t) {
                this.RedT = t
            },
            random: function() {
                var t = arguments.length > 0 && void 0 !== arguments[0] && arguments[0]
                  , e = ~~(6 * Math.random());
                return this.setIcon(e),
                t && (this.data = e),
                e
            },
            setIcon: function(t) {
                var e = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                this.icon.spriteFrame = this.RedT.icons[t],
                e && (this.data = t)
            }
        }),
        cc._RF.pop()
    }
    , {}],
    AngryBirds_reelsL: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "254d4+O0EJLmrFqrwJc7Bsf", "AngryBirds_reelsL"),
        cc.Class({
            extends: cc.Component,
            properties: {},
            init: function(t) {
                var e = this;
                this.RedT = t,
                this.icons = [];
                var i = this;
                Promise.all([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0].map(function(t, e) {
                    var n = cc.instantiate(i.RedT.iconLPrefab);
                    return i.node.addChild(n),
                    (n = n.getComponent("AngryBirds-item")).init(i.RedT),
                    e > 2 && e < 14 && n.random(),
                    n
                })).then(function(t) {
                    e.icons = t,
                    e.icons[19].setIcon(e.icons[2].random(!0)),
                    e.icons[18].setIcon(e.icons[1].random(!0)),
                    e.icons[17].setIcon(e.icons[0].random(!0))
                })
            },
            copy: function() {
                this.icons[19].setIcon(this.icons[2].data),
                this.icons[18].setIcon(this.icons[1].data),
                this.icons[17].setIcon(this.icons[0].data),
                this.node.y = 0
            },
            spin: function(t) {
                this.node.stopAllActions();
                var e = cc.moveTo(1.1, cc.v2(this.node.x, -(this.node.height - 225.84))).easing(cc.easeInOut(3))
                  , i = cc.callFunc(function() {
                    this.copy()
                }, this);
                this.node.runAction(cc.sequence(cc.delayTime(.1 * t), e, i))
            },
            stop: function() {
                this.node.stopAllActions(),
                this.copy()
            }
        }),
        cc._RF.pop()
    }
    , {}],
    AngryBirds_reelsR: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "77651BdeG5Cw5a2bw3wvZf0", "AngryBirds_reelsR"),
        cc.Class({
            extends: cc.Component,
            properties: {},
            init: function(t) {
                var e = this;
                this.RedT = t,
                this.icons = [];
                var i = this;
                Promise.all([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0].map(function(t, e) {
                    var n = cc.instantiate(i.RedT.iconRPrefab);
                    return i.node.addChild(n),
                    (n = n.getComponent("AngryBirds-itemR")).init(i.RedT),
                    e > 2 && e < 14 && n.random(),
                    n
                })).then(function(t) {
                    e.icons = t,
                    e.icons[22].setIcon(e.icons[2].random(!0)),
                    e.icons[21].setIcon(e.icons[1].random(!0)),
                    e.icons[20].setIcon(e.icons[0].random(!0))
                })
            },
            copy: function() {
                this.icons[22].setIcon(this.icons[2].data),
                this.icons[21].setIcon(this.icons[1].data),
                this.icons[20].setIcon(this.icons[0].data),
                this.node.y = 0
            },
            spin: function(t) {
                this.node.stopAllActions();
                var e = cc.moveTo(1.5, cc.v2(this.node.x, -(this.node.height - 189))).easing(cc.easeInOut(3))
                  , i = cc.callFunc(function() {
                    this.copy(),
                    4 === t && this.RedT.hieuUng()
                }, this);
                this.node.runAction(cc.sequence(cc.delayTime(.15 * t), e, i))
            },
            stop: function() {
                this.node.stopAllActions(),
                this.copy()
            }
        }),
        cc._RF.pop()
    }
    , {}],
    AngryBirds: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "30b8fKriZRPeqMEQoyRprQy", "AngryBirds");
        var n = t("Helper")
          , o = t("AngryBirds_reelsL")
          , c = t("AngryBirds_reelsR");
        cc.Class({
            extends: cc.Component,
            properties: {
                main: {
                    default: null,
                    type: cc.Node
                },
                background: cc.Node,
                line: cc.Node,
                reelsL: {
                    default: [],
                    type: o
                },
                reelsR: {
                    default: [],
                    type: c
                },
                icons: {
                    default: [],
                    type: cc.SpriteFrame
                },
                iconsX: {
                    default: [],
                    type: cc.SpriteFrame
                },
                iconLPrefab: cc.Prefab,
                iconRPrefab: cc.Prefab,
                buttonSpin: cc.Node,
                buttonAuto: cc.Node,
                buttonStop: cc.Node,
                buttonCoint: cc.Node,
                nodeRed: cc.Node,
                nodeXu: cc.Node,
                bet: cc.Node,
                notice: cc.Node,
                prefabNotice: cc.Prefab,
                hu: cc.Label,
                cuoc: "",
                isAuto: !1,
                isSpin: !1,
                red: !0,
                btnScaleIn: {
                    default: null,
                    type: cc.Node
                },
                btnScaleOut: {
                    default: null,
                    type: cc.Node
                }
            },
            init: function(t) {
                this.RedT = t,
                cc.RedT.setting.angrybird = cc.RedT.setting.angrybird || {},
                "true" == localStorage.getItem("angrybird") && (this.node.active = !0),
                void 0 !== cc.RedT.setting.angrybird.position && (this.node.position = cc.RedT.setting.angrybird.position),
                void 0 !== cc.RedT.setting.angrybird.bet && cc.RedT.setting.angrybird.bet != this.cuoc && this.intChangerBet(),
                void 0 !== cc.RedT.setting.angrybird.red && this.red != cc.RedT.setting.angrybird.red && this.changerCoint(),
                void 0 !== cc.RedT.setting.angrybird.isAuto && (this.isAuto,
                cc.RedT.setting.angrybird.isAuto)
            },
            onLoad: function() {
                var t = this;
                this.ttOffset = null,
                Promise.all(this.reelsL.map(function(e) {
                    e.init(t)
                })),
                Promise.all(this.reelsR.map(function(e) {
                    e.init(t)
                }))
            },
            onEnable: function() {
                this.onGetHu(),
                this.background.on(cc.Node.EventType.TOUCH_START, this.eventStart, this),
                this.background.on(cc.Node.EventType.TOUCH_MOVE, this.eventMove, this),
                this.background.on(cc.Node.EventType.TOUCH_END, this.eventEnd, this),
                this.background.on(cc.Node.EventType.TOUCH_CANCEL, this.eventEnd, this),
                this.background.on(cc.Node.EventType.MOUSE_ENTER, this.setTop, this)
            },
            onDisable: function() {
                this.background.off(cc.Node.EventType.TOUCH_START, this.eventStart, this),
                this.background.off(cc.Node.EventType.TOUCH_MOVE, this.eventMove, this),
                this.background.off(cc.Node.EventType.TOUCH_END, this.eventEnd, this),
                this.background.off(cc.Node.EventType.TOUCH_CANCEL, this.eventEnd, this),
                this.background.off(cc.Node.EventType.MOUSE_ENTER, this.setTop, this),
                this.onCloseGame()
            },
            eventStart: function(t) {
                this.setTop(),
                this.ttOffset = cc.v2(t.touch.getLocationX() - this.node.position.x, t.touch.getLocationY() - this.node.position.y)
            },
            eventMove: function(t) {
                this.node.position = cc.v2(t.touch.getLocationX() - this.ttOffset.x, t.touch.getLocationY() - this.ttOffset.y)
            },
            eventEnd: function() {
                cc.RedT.setting.angrybird.position = this.node.position
            },
            setTop: function() {
                this.node.parent.insertChild(this.node)
            },
            openGame: function() {
                cc.RedT.audio.playClick(),
                cc.RedT.IS_LOGIN ? (this.node.active = !0,
                localStorage.setItem("angrybird", !0),
                this.setTop()) : cc.RedT.inGame.dialog.showSignIn()
            },
            closeGame: function() {
                this.node.active = !1,
                localStorage.setItem("angrybird", !1)
            },
            changerCoint: function() {
                this.red = cc.RedT.setting.angrybird.red = !this.red,
                this.nodeRed.active = !this.nodeRed.active,
                this.nodeXu.active = !this.nodeXu.active,
                this.onGetHu()
            },
            intChangerBet: function() {
                var t = this;
                Promise.all(this.bet.children.map(function(e) {
                    e.name == cc.RedT.setting.angrybird.bet ? (t.cuoc = e.name,
                    e.children[0].active = !0,
                    e.pauseSystemEvents()) : (e.children[0].active = !1,
                    e.resumeSystemEvents())
                }))
            },
            changerBet: function(t, e) {
                this.cuoc = cc.RedT.setting.angrybird.bet = e;
                var i = t.target;
                Promise.all(this.bet.children.map(function(t) {
                    t == i ? (t.children[0].active = !0,
                    t.pauseSystemEvents()) : (t.children[0].active = !1,
                    t.resumeSystemEvents())
                })),
                this.onGetHu()
            },
            autoSpin: function() {
                var t = this;
                Promise.all([0, 1, 2, 3, 4].map(function(e) {
                    e < 3 ? t.reelsL[e].spin(e) : t.reelsR[e - 3].spin(e)
                }))
            },
            onSpin: function() {
                this.buttonSpin.pauseSystemEvents(),
                this.buttonCoint.pauseSystemEvents(),
                Promise.all(this.bet.children.map(function(t) {
                    t.pauseSystemEvents()
                }))
            },
            offSpin: function() {
                this.isSpin = this.buttonStop.active = this.isAuto = !1,
                this.buttonAuto.color = cc.color(155, 155, 155),
                this.buttonAuto.active = this.buttonSpin.active = !0,
                this.buttonSpin.resumeSystemEvents(),
                this.buttonCoint.resumeSystemEvents(),
                Promise.all(this.bet.children.map(function(t) {
                    t.children[0].active || t.resumeSystemEvents()
                }))
            },
            onClickSpin: function() {
                this.isSpin || (this.isSpin = !0,
                this.onSpin(),
                this.onGetSpin())
            },
            onClickAuto: function() {
                this.isAuto = cc.RedT.setting.angrybird.isAuto = !this.isAuto,
                this.buttonAuto.color = this.isAuto ? cc.Color.WHITE : cc.color(155, 155, 155),
                this.buttonStop.active = !!this.isSpin && !!this.isAuto,
                this.buttonAuto.active = !this.buttonStop.active,
                this.buttonSpin.active = !this.isSpin
            },
            onClickStop: function() {
                this.onClickAuto(),
                this.buttonStop.active = !1
            },
            onGetInfo: function() {
                cc.RedT.send({
                    g: {
                        angrybird: {
                            info: {
                                cuoc: this.cuoc,
                                red: this.red
                            }
                        }
                    }
                })
            },
            onGetSpin: function() {
                cc.RedT.send({
                    g: {
                        angrybird: {
                            spin: {
                                cuoc: this.cuoc,
                                red: this.red
                            }
                        }
                    }
                })
            },
            onCloseGame: function() {
                this.isSpin = !1,
                Promise.all(this.reelsL.map(function(t) {
                    t.stop()
                })),
                Promise.all(this.reelsR.map(function(t) {
                    t.stop()
                })),
                this.offSpin()
            },
            addNotice: function(t) {
                var e = cc.instantiate(this.prefabNotice);
                e.getComponent("mini_warning").text.string = t,
                this.notice.addChild(e)
            },
            onData: function(t) {
                var e = this
                  , i = this;
                void 0 !== t.status && (1 === t.status ? (this.notice.removeAllChildren(),
                this.win = t.win,
                this.nohu = t.nohu,
                this.isBigWin = t.isBigWin,
                this.buttonStop.active = !!this.isAuto,
                this.buttonAuto.active = this.buttonSpin.active = !this.buttonStop.active,
                Promise.all(t.celR.map(function(t, e) {
                    Promise.all(t.map(function(t, n) {
                        i.reelsR[e].icons[n].setIcon(t, !0)
                    }))
                })),
                Promise.all(t.cel.map(function(t, e) {
                    return Promise.all(t.map(function(t, n) {
                        i.reelsL[e].icons[n].setIcon(t, !0)
                    })).then(function(t) {
                        return t
                    })
                })).then(function(t) {
                    e.autoSpin()
                })) : this.offSpin()),
                void 0 !== t.line_win && (this.line_win = t.line_win),
                void 0 !== t.log && this.RedT.Dialog.AngryBird_history.onData(t.log),
                void 0 !== t.top && this.RedT.Dialog.AngryBird_top.onData(t.top),
                void 0 !== t.notice && this.addNotice(t.notice)
            },
            copy: function() {
                Promise.all(this.reelsL.map(function(t) {
                    void 0 !== t.icons && void 0 !== t.icons[16] && void 0 !== t.icons[16].setIcon && (t.icons[16].setIcon(t.icons[2].data),
                    t.icons[15].setIcon(t.icons[1].data),
                    t.icons[14].setIcon(t.icons[0].data))
                })),
                Promise.all(this.reelsR.map(function(t) {
                    void 0 !== t.icons && void 0 !== t.icons[16] && void 0 !== t.icons[16].setIcon && (t.icons[16].setIcon(t.icons[2].data),
                    t.icons[15].setIcon(t.icons[1].data),
                    t.icons[14].setIcon(t.icons[0].data))
                }))
            },
            random: function() {
                Promise.all(this.reelsL.map(function(t) {
                    Promise.all(t.icons.map(function(t, e) {
                        e > 2 && e < 14 && t.random()
                    }))
                })),
                Promise.all(this.reelsR.map(function(t) {
                    Promise.all(t.icons.map(function(t, e) {
                        e > 2 && e < 14 && t.random()
                    }))
                }))
            },
            onGetHu: function() {
                var t = this;
                if (void 0 !== cc.RedT.setting.topHu.data && this.node.active) {
                    var e = this;
                    Promise.all(cc.RedT.setting.topHu.data.arb.filter(function(t) {
                        return t.type == e.cuoc && t.red == e.red
                    })).then(function(e) {
                        var i = n.getOnlyNumberInString(t.hu.string)
                          , o = e[0].bet;
                        i - o != 0 && n.numberTo(t.hu, i, o, 1500, !0)
                    })
                }
            },
            hieuUng: function() {
                if (this.nohu) {
                    this.nohu = !1,
                    1 == this.isAuto && this.onClickStop();
                    var t = cc.instantiate(this.RedT.PrefabNoHu)
                      , e = (t = t.getComponent(cc.Animation)).node.children[6].getComponent(cc.Label);
                    this.RedT.nodeEfect.addChild(t.node),
                    t.on("play", function() {
                        var i = cc.callFunc(function() {
                            cc.RedT.audio.playEf("winHu"),
                            n.numberTo(e, 0, this.win, 1e3, !0)
                        }, this);
                        t.node.runAction(cc.sequence(cc.delayTime(.25), i))
                    }, this),
                    t.on("finished", function() {
                        t.node.destroy(),
                        this.win = 0,
                        this.hieuUng()
                    }, this),
                    t.play()
                } else if (!this.nohu && this.isBigWin) {
                    this.isBigWin = !1;
                    var i = cc.instantiate(this.RedT.prefabBigWin);
                    (i = i.getComponent(cc.Animation)).on("finished", function() {
                        i.node.destroy(),
                        this.isAuto ? this.onGetSpin() : this.offSpin()
                    }, this),
                    i.node.bet = this.win,
                    i.node.red = this.red,
                    i.node.position = cc.v2(0, 98),
                    this.notice.addChild(i.node),
                    this.win = 0,
                    this.isAuto || this.offSpin()
                } else if (!this.isBigWin && this.win > 0) {
                    var o = new cc.Node;
                    o.addComponent(cc.Label),
                    o = o.getComponent(cc.Label),
                    n.numberTo(o, 0, this.win, 600, !0),
                    o.font = this.red ? cc.RedT.util.fontCong : cc.RedT.util.fontTru,
                    o.lineHeight = 130,
                    o.fontSize = 25,
                    o.node.position = cc.v2(0, 98),
                    o.node.runAction(cc.sequence(cc.delayTime(1.5), cc.callFunc(function() {
                        o.node.destroy(),
                        this.hieuUng(),
                        this.offLineWin()
                    }, this))),
                    this.notice.addChild(o.node),
                    this.win = 0,
                    this.onLineWin()
                } else
                    this.isAuto ? this.timeOut = setTimeout(function() {
                        this.onGetSpin()
                    }
                    .bind(this), 300) : this.offSpin()
            },
            onLineWin: function() {
                var t = this;
                Promise.all(this.line_win.map(function(e) {
                    t.line.children[e.line - 1].active = !0
                }))
            },
            offLineWin: function() {
                Promise.all(this.line.children.map(function(t) {
                    t.active = !1
                }))
            },
            zoom: function(t) {
                1.2 == this.main.getScale() ? (this.main.setScale(.8, .8),
                this.btnScaleIn.active = !0,
                this.btnScaleOut.active = !1) : (this.main.setScale(1.2, 1.2),
                this.btnScaleIn.active = !1,
                this.btnScaleOut.active = !0)
            }
        }),
        cc._RF.pop()
    }
    , {
        AngryBirds_reelsL: "AngryBirds_reelsL",
        AngryBirds_reelsR: "AngryBirds_reelsR",
        Helper: "Helper"
    }],
    Bank: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "e83d55pg19B9a0JKV75kU4f", "Bank"),
        cc.Class({
            extends: cc.Component,
            properties: {
                header: cc.Node,
                nap: cc.Node,
                rut: cc.Node
            },
            init: function() {
                var t = this;
                this.nap = this.nap.getComponent("bankNap"),
                this.rut = this.rut.getComponent("bankRut"),
                this.rut.init(),
                this.body = [this.nap, this.rut],
                Promise.all(this.header.children.map(function(t) {
                    return t.getComponent("itemContentMenu")
                })).then(function(e) {
                    t.header = e
                })
            },
            onSelectHead: function(t, e) {
                Promise.all(this.header.map(function(t) {
                    t.node.name == e ? t.select() : t.unselect()
                })),
                Promise.all(this.body.map(function(t) {
                    t.node.name == e ? t.node.active = !0 : t.node.active = !1
                }))
            },
            onData: function(t) {
                t.list && this.nap.onData(t.list)
            }
        }),
        cc._RF.pop()
    }
    , {}],
    BaoMatGame: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "52a86OUw8tI17le2VUwkbZa", "BaoMatGame"),
        cc.Class({
            extends: cc.Component,
            properties: {},
            start: function() {}
        }),
        cc._RF.pop()
    }
    , {}],
    BaoMatTaiKhoan: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "dd2668dqpdKMbNtz9sjjHi2", "BaoMatTaiKhoan"),
        cc.Class({
            extends: cc.Component,
            properties: {},
            start: function() {}
        }),
        cc._RF.pop()
    }
    , {}],
    BaoMat: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "ec1292CT1ZJL5oAGF36VfTW", "BaoMat");
        var n = t("DangKyOTP")
          , o = t("DoiMatKhau")
          , c = t("BaoMatGame")
          , s = t("BaoMatTaiKhoan");
        cc.Class({
            extends: cc.Component,
            properties: {
                header: {
                    default: null,
                    type: cc.Node
                },
                DangKyOTP: n,
                DoiMatKhau: o,
                BaoMatGame: c,
                BaoMatTaiKhoan: s
            },
            init: function() {
                var t = this;
                this.body = [this.DangKyOTP.node, this.DoiMatKhau.node, this.BaoMatGame.node, this.BaoMatTaiKhoan.node],
                Promise.all(this.header.children.map(function(t) {
                    return t.getComponent("itemContentMenu")
                })).then(function(e) {
                    t.header = e
                })
            },
            onSelectHead: function(t, e) {
                Promise.all(this.header.map(function(t) {
                    t.node.name == e ? t.select() : t.unselect()
                })),
                Promise.all(this.body.map(function(t) {
                    t.name == e ? t.active = !0 : t.active = !1
                }))
            }
        }),
        cc._RF.pop()
    }
    , {
        BaoMatGame: "BaoMatGame",
        BaoMatTaiKhoan: "BaoMatTaiKhoan",
        DangKyOTP: "DangKyOTP",
        DoiMatKhau: "DoiMatKhau"
    }],
    BaseControll: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "19011C1h3JPzKZi+tiWEqax", "BaseControll"),
        e.exports = {
            IS_LOGIN: !1,
            IS_SOUND: !0,
            isConnected: !1,
            audio: null,
            _socket: null,
            user: {},
            prefab: {},
            setting: {},
            util: {},
            connect: function(t) {
                var e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "/"
                  , i = arguments.length > 2 && void 0 !== arguments[2] && arguments[2]
                  , n = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
                this.isConnected || (this._socket = new WebSocket("ws" + (n ? "s" : "") + "://" + t + (i ? ":" + i : "") + e),
                this._socket.onopen = this._onSocketConnect,
                this._socket.onclose = this._onSocketDisconnect,
                this._socket.onmessage = this._onSocketData,
                this._socket.onerror = this._onSocketError,
                this.isConnected = !0)
            },
            disconnect: function() {
                this.isConnected = !1,
                this._socket.close()
            },
            send: function(t) {
                var e = this;
                if (!this._socket || 1 !== this._socket.readyState)
                    return this.reconnect(),
                    void setTimeout(function() {
                        try {
                            e._socket && 1 === e._socket.readyState && e._socket.send(e._encodeMessage(t))
                        } catch (t) {
                            e.inGame.loading.active = !1,
                            e.inGame.notice.show({
                                title: "TH\xd4NG B\xc1O",
                                text: "KH\xd4NG th\u1ec3 k\u1ebft n\u1ed1i t\u1edbi m\xe1y ch\u1ee7..."
                            })
                        }
                    }, 500);
                try {
                    this._socket.send(this._encodeMessage(t))
                } catch (t) {
                    this.inGame.loading.active = !1,
                    this.inGame.notice.show({
                        title: "TH\xd4NG B\xc1O",
                        text: "KH\xd4NG th\u1ec3 k\u1ebft n\u1ed1i t\u1edbi m\xe1y ch\u1ee7..."
                    })
                }
            },
            _decodeMessage: function(t) {
                return JSON.parse(t)
            },
            _encodeMessage: function(t) {
                return JSON.stringify(t)
            },
            _onSocketConnect: function() {
                cc.RedT.isConnected = !0,
                cc.RedT._reconnectIndex = 0
            },
            _onSocketDisconnect: function() {
                cc.RedT.isConnected = !1,
                cc.RedT.IS_LOGIN ? cc.RedT.inGame.signOut() : cc.RedT.inGame.dialog.onCloseDialog(),
                cc.RedT.reconnect()
            },
            _onSocketData: function(t) {
                var e = t.data;
                e = cc.RedT._decodeMessage(e),
                cc.RedT.inGame.onData(e)
            },
            _onSocketError: function(t) {},
            reconnect: function() {
                var t = window.location.hostname || "127.0.0.1"
                  , e = "https:" === window.location.protocol
                  , i = window.location.port ? parseInt(window.location.port, 10) : 0;
                i > 0 || (i = e ? 443 : 8080),
                this.connect(t, "/ws", i, e)
            },
            init: function() {
                this.initPrototype()
            },
            initPrototype: function() {
                String.format || (String.format = function(t) {
                    var e = Array.prototype.slice.call(arguments, 1);
                    return t.replace(/{(\d+)}/g, function(t, i) {
                        return void 0 !== e[i] ? e[i] : t
                    })
                }
                )
            },
            setAutoLogin: function(t) {
                localStorage.setItem("AUTO_LOGIN", t)
            },
            isAutoLogin: function() {
                return "true" == localStorage.getItem("AUTO_LOGIN")
            },
            setSoundGame: function(t) {
                localStorage.setItem("SOUND_GAME", t)
            },
            isSoundGame: function() {
                return "true" == localStorage.getItem("SOUND_GAME")
            },
            setSoundBackground: function(t) {
                localStorage.setItem("SOUND_BACKGROUND", t)
            },
            isSoundBackground: function() {
                return "true" == localStorage.getItem("SOUND_BACKGROUND")
            },
            userData: function(t) {
                void 0 !== t.name && (this.user.name = t.name),
                void 0 !== t.red && (this.user.red = t.red),
                void 0 !== t.xu && (this.user.xu = t.xu),
                void 0 !== t.ketSat && (this.user.ketSat = t.ketSat),
                void 0 !== t.UID && (this.user.UID = t.UID),
                void 0 !== t.phone && (this.user.phone = t.phone),
                void 0 !== t.email && (this.user.email = t.email),
                void 0 !== t.joinedOn && (this.user.joinedOn = t.joinedOn),
                void 0 !== t.security && (this.user.security = t.security),
                void 0 !== t.level && (this.user.level = t.level),
                void 0 !== t.vipHT && (this.user.vipHT = t.vipHT),
                void 0 !== t.vipNext && (this.user.vipNext = t.vipNext)
            }
        },
        cc._RF.pop()
    }
    , {}],
    BauCua_LichSu: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "4b4f6CxJKNB7ada2j1ouX/g", "BauCua_LichSu");
        var n = t("Helper");
        cc.Class({
            extends: cc.Component,
            properties: {
                page: cc.Prefab,
                content: cc.Node,
                cointRed: cc.Node,
                cointXu: cc.Node,
                red: !0
            },
            init: function(t) {
                this.RedT = t
            },
            onLoad: function() {
                var t = this;
                this.page = cc.instantiate(this.page),
                this.page.y = -307,
                this.node.addChild(this.page),
                this.page = this.page.getComponent("Pagination"),
                Promise.all(this.content.children.map(function(t) {
                    return t.getComponent("BauCua_ls_item")
                })).then(function(e) {
                    t.content = e
                }),
                this.page.init(this)
            },
            onEnable: function() {
                this.get_data()
            },
            get_data: function() {
                var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
                cc.RedT.send({
                    g: {
                        baucua: {
                            viewlogs: {
                                red: this.red,
                                page: t
                            }
                        }
                    }
                })
            },
            changerCoint: function() {
                this.red = !this.red,
                this.cointRed.active = !this.cointRed.active,
                this.cointXu.active = !this.cointXu.active,
                this.get_data()
            },
            onData: function(t) {
                var e = this;
                this.page.onSet(t.page, t.kmess, t.total),
                Promise.all(this.content.map(function(i, o) {
                    var c = t.data[o];
                    void 0 !== c ? (i.node.active = !0,
                    i.time.string = n.getStringDateByTime(c.time),
                    i.phien.string = c.phien,
                    i.thang.string = n.numberWithCommas(c.betwin),
                    Promise.all(i.kq.map(function(t, i) {
                        t.spriteFrame = e.RedT.iconMini[c.kq[i]]
                    })),
                    Promise.all(i.datLabel.map(function(t, e) {
                        c[e] > 0 ? (t.node.parent.active = !0,
                        t.string = n.nFormatter(c[e], 1)) : t.node.parent.active = !1
                    }))) : i.node.active = !1
                }))
            }
        }),
        cc._RF.pop()
    }
    , {
        Helper: "Helper"
    }],
    BauCua_linhVat: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "bb46bQsB6lOkIXs9oBGBiCh", "BauCua_linhVat");
        var n = t("Helper");
        cc.Class({
            extends: cc.Component,
            properties: {
                xLabel: cc.Label,
                totall: cc.Label,
                me: cc.Label,
                nodeMe: cc.Node,
                nodeSelect: cc.Node
            },
            meCuoc: function(t) {
                t ? (this.nodeMe.active = !0,
                this.me.string = n.nFormatter(t, 1)) : this.nodeMe.active = !1
            },
            totallCuoc: function(t) {
                this.totall.string = t ? n.nFormatter(t, 1) : 0
            },
            Select: function(t) {
                this.nodeSelect.active = !0,
                t > 1 ? (this.xLabel.node.active = !0,
                this.xLabel.string = "x" + t) : this.xLabel.node.active = !1
            },
            unSelect: function() {
                this.nodeSelect.active = this.xLabel.node.active = !1
            }
        }),
        cc._RF.pop()
    }
    , {
        Helper: "Helper"
    }],
    BauCua_logMini: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "058c1CPbRxHYZ8b7k46swQK", "BauCua_logMini"),
        cc.Class({
            extends: cc.Component,
            properties: {
                icon: {
                    default: [],
                    type: cc.Sprite
                }
            }
        }),
        cc._RF.pop()
    }
    , {}],
    BauCua_ls_item: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "34cf8eBwhVF04H8tSWu0eiE", "BauCua_ls_item"),
        cc.Class({
            extends: cc.Component,
            properties: {
                time: cc.Label,
                phien: cc.Label,
                thang: cc.Label,
                kq: {
                    default: [],
                    type: cc.Sprite
                },
                datLabel: {
                    default: [],
                    type: cc.Label
                }
            }
        }),
        cc._RF.pop()
    }
    , {}],
    BauCua_top_item: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "d2407aqkttNVKBLKz6pUcVF", "BauCua_top_item"),
        cc.Class({
            extends: cc.Component,
            properties: {
                stt: cc.Label,
                nick: cc.Label,
                win: cc.Label
            }
        }),
        cc._RF.pop()
    }
    , {}],
    BauCua_top: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "6692a+IWv5GELCMBYie/TgO", "BauCua_top");
        var n = t("Helper");
        cc.Class({
            extends: cc.Component,
            properties: {
                item: cc.Prefab,
                content: cc.Node,
                cointRed: cc.Node,
                cointXu: cc.Node,
                red: !0
            },
            init: function(t) {
                this.RedT = t
            },
            onEnable: function() {
                this.get_data()
            },
            get_data: function() {
                arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                cc.RedT.send({
                    g: {
                        baucua: {
                            tops: this.red
                        }
                    }
                })
            },
            changerCoint: function() {
                this.red = !this.red,
                this.cointRed.active = !this.cointRed.active,
                this.cointXu.active = !this.cointXu.active,
                this.get_data()
            },
            onData: function(t) {
                this.content.removeAllChildren();
                var e = this;
                Promise.all(t.map(function(t, i) {
                    var o = cc.instantiate(e.item)
                      , c = o.getComponent("BauCua_top_item");
                    c.stt.string = i + 1,
                    c.nick.string = t.name,
                    c.win.string = n.numberWithCommas(t.bet),
                    o.children[0].active = !(1 & i),
                    e.content.addChild(o)
                }))
            }
        }),
        cc._RF.pop()
    }
    , {
        Helper: "Helper"
    }],
    BauCua: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "913f0/duAtI8acXyToc0QnK", "BauCua");
        var n = t("Helper")
          , o = t("BauCua_linhVat");
        cc.Class({
            extends: cc.Component,
            properties: {
                background: cc.Node,
                linhVat: {
                    default: [],
                    type: o
                },
                iconMini: {
                    default: [],
                    type: cc.SpriteFrame
                },
                iconLV: {
                    default: [],
                    type: cc.SpriteFrame
                },
                dices: {
                    default: [],
                    type: cc.Sprite
                },
                logHuou: cc.Label,
                logBau: cc.Label,
                logGa: cc.Label,
                logCa: cc.Label,
                logCua: cc.Label,
                logTom: cc.Label,
                titleTime: cc.Label,
                labelTime: cc.Label,
                labelHu: cc.Label,
                Animation: cc.Animation,
                bet: cc.Node,
                nodeRed: cc.Node,
                nodeXu: cc.Node,
                logs: cc.Node,
                prefabLogs: cc.Prefab,
                notice: cc.Node,
                prefabNotice: cc.Prefab,
                cuoc: "",
                red: !0
            },
            init: function(t) {
                this.RedT = t,
                this.Top = t.Dialog.BauCua_top,
                this.LichSu = t.Dialog.BauCua_LichSu,
                cc.RedT.setting.baucua = cc.RedT.setting.baucua || {
                    regOpen: !1,
                    data: {
                        meXuBau: 0,
                        meXuCa: 0,
                        meXuCua: 0,
                        meXuGa: 0,
                        meXuHuou: 0,
                        meXuTom: 0,
                        meRedBau: 0,
                        meRedCa: 0,
                        meRedCua: 0,
                        meRedGa: 0,
                        meRedHuou: 0,
                        meRedTom: 0,
                        redBau: 0,
                        redCa: 0,
                        redCua: 0,
                        redGa: 0,
                        redHuou: 0,
                        redTom: 0,
                        xuBau: 0,
                        xuCa: 0,
                        xuCua: 0,
                        xuGa: 0,
                        xuHuou: 0,
                        xuTom: 0
                    },
                    logLV: {},
                    red: !0,
                    bet: "100"
                },
                "true" == localStorage.getItem("bauCua") && (this.node.active = !0),
                void 0 !== cc.RedT.setting.baucua.position && (this.node.position = cc.RedT.setting.baucua.position),
                void 0 !== cc.RedT.setting.baucua.time_remain && (cc.RedT.setting.baucua.time_remain++,
                this.nextRealTime()),
                cc.RedT.IS_LOGIN && (this.logLVHandling(cc.RedT.setting.baucua.logLV),
                this.DataHandling(cc.RedT.setting.baucua.data),
                this.red != cc.RedT.setting.baucua.red && this.changerCoint(),
                void 0 !== cc.RedT.setting.baucua.logLV && this.logLVHandling(cc.RedT.setting.baucua.logLV),
                void 0 !== cc.RedT.setting.baucua.logs && this.addLogs(),
                this.intChangerBet()),
                this.Animation.on("finished", this.AnimationFinish, this)
            },
            onLoad: function() {
                this.ttOffset = null
            },
            onEnable: function() {
                this.regEvent(!0),
                this.background.on(cc.Node.EventType.TOUCH_START, this.eventStart, this),
                this.background.on(cc.Node.EventType.TOUCH_MOVE, this.eventMove, this),
                this.background.on(cc.Node.EventType.TOUCH_END, this.eventEnd, this),
                this.background.on(cc.Node.EventType.TOUCH_CANCEL, this.eventEnd, this),
                this.background.on(cc.Node.EventType.MOUSE_ENTER, this.setTop, this)
            },
            onDisable: function() {
                this.regEvent(!1),
                this.background.off(cc.Node.EventType.TOUCH_START, this.eventStart, this),
                this.background.off(cc.Node.EventType.TOUCH_MOVE, this.eventMove, this),
                this.background.off(cc.Node.EventType.TOUCH_END, this.eventEnd, this),
                this.background.off(cc.Node.EventType.TOUCH_CANCEL, this.eventEnd, this),
                this.background.off(cc.Node.EventType.MOUSE_ENTER, this.setTop, this)
            },
            regEvent: function(t) {
                cc.RedT.send({
                    g: {
                        baucua: cc.RedT.setting.baucua.regOpen ? {
                            view: t
                        } : {
                            view: t,
                            regOpen: !0
                        }
                    }
                })
            },
            eventStart: function(t) {
                this.setTop(),
                this.ttOffset = cc.v2(t.touch.getLocationX() - this.node.position.x, t.touch.getLocationY() - this.node.position.y)
            },
            eventMove: function(t) {
                this.node.position = cc.v2(t.touch.getLocationX() - this.ttOffset.x, t.touch.getLocationY() - this.ttOffset.y)
            },
            eventEnd: function() {
                cc.RedT.setting.baucua.position = this.node.position
            },
            openGame: function() {
                cc.RedT.audio.playClick(),
                cc.RedT.IS_LOGIN ? (this.node.active = !0,
                localStorage.setItem("bauCua", !0),
                this.setTop()) : cc.RedT.inGame.dialog.showSignIn()
            },
            closeGame: function() {
                cc.RedT.audio.playUnClick(),
                this.node.active = !1,
                localStorage.setItem("bauCua", !1)
            },
            setTop: function() {
                this.node.parent.insertChild(this.node)
            },
            changerCoint: function() {
                this.red = !this.red,
                this.nodeRed.active = !this.nodeRed.active,
                this.nodeXu.active = !this.nodeXu.active,
                cc.RedT.setting.baucua.regOpen && this.DataHandling(cc.RedT.setting.baucua.data),
                cc.RedT.setting.baucua.red = this.red
            },
            intChangerBet: function() {
                var t = this;
                Promise.all(this.bet.children.map(function(e) {
                    e.name == cc.RedT.setting.baucua.bet ? (t.cuoc = e.name,
                    e.children[0].active = !0,
                    e.pauseSystemEvents()) : (e.children[0].active = !1,
                    e.resumeSystemEvents())
                }))
            },
            changerBet: function(t, e) {
                this.cuoc = e;
                var i = t.target;
                Promise.all(this.bet.children.map(function(t) {
                    t == i ? (t.children[0].active = !0,
                    t.pauseSystemEvents()) : (t.children[0].active = !1,
                    t.resumeSystemEvents())
                })),
                cc.RedT.setting.baucua.bet = i.name
            },
            AnimationFinish: function() {
                this.addLogs();
                for (var t = cc.RedT.setting.baucua.logs[0], e = {}, i = 0; i < 3; i++) {
                    var n = t[i];
                    cc.RedT.setting.baucua.logLV[n] += 1,
                    void 0 === e[n] ? e[n] = 1 : e[n] += 1
                }
                for (var o = 0; o < 6; o++)
                    void 0 !== e[o] && this.linhVat[o].Select(e[o]);
                this.logLVHandling(cc.RedT.setting.baucua.logLV)
            },
            datCuoc: function(t, e) {
                this.cuoc < 100 ? this.addNotice("Vui l\xf2ng ch\u1ecdn m\u1ee9c c\u01b0\u1ee3c...") : cc.RedT.send({
                    g: {
                        baucua: {
                            cuoc: {
                                cuoc: this.cuoc,
                                red: this.red,
                                linhVat: e
                            }
                        }
                    }
                })
            },
            addNotice: function(t) {
                var e = cc.instantiate(this.prefabNotice);
                e.getComponent("mini_warning").text.string = t,
                this.notice.addChild(e)
            },
            setDice: function(t) {
                var e = this;
                Promise.all(t.map(function(t, i) {
                    e.dices[i].spriteFrame = e.iconLV[t]
                }))
            },
            addLogs: function() {
                var t = this;
                this.logs.removeAllChildren(),
                Promise.all(cc.RedT.setting.baucua.logs.map(function(e, i) {
                    var n = cc.instantiate(t.prefabLogs)
                      , o = n.getComponent("BauCua_logMini");
                    Promise.all(o.icon.map(function(i, n) {
                        i.spriteFrame = t.iconMini[e[n]]
                    })),
                    0 == i && (n.children[0].children[0].active = !0,
                    n.children[1].children[0].active = !0,
                    n.children[2].children[0].active = !0),
                    t.logs.addChild(n)
                }))
            },
            onData: function(t) {
                if (void 0 !== t.data) {
                    Object.assign(cc.RedT.setting.baucua.data, t.data);
                    this.DataHandling(t.data)
                }
                void 0 !== t.logLV && (Object.assign(cc.RedT.setting.baucua.logLV, t.logLV),
                this.logLVHandling(t.logLV)),
                void 0 !== t.status && this.status(t.status),
                void 0 !== t.logs && (cc.RedT.setting.baucua.logs = t.logs,
                this.addLogs()),
                void 0 !== t.tops && this.Top.onData(t.tops),
                void 0 !== t.viewlogs && this.LichSu.onData(t.viewlogs),
                void 0 !== t.regOpen && (cc.RedT.setting.baucua.regOpen = !0),
                void 0 !== t.time_remain && (cc.RedT.setting.baucua.time_remain = t.time_remain,
                this.playTime()),
                void 0 !== t.finish && (cc.RedT.setting.baucua.regOpen && (this.unSelect(),
                void 0 !== this.timeInterval && clearInterval(this.timeInterval),
                cc.RedT.setting.baucua.logs.unshift([t.finish.dices[0], t.finish.dices[1], t.finish.dices[2]]),
                cc.RedT.setting.baucua.logs.length > 15 && cc.RedT.setting.baucua.logs.pop(),
                this.setDice(t.finish.dices),
                this.Animation.node.active = !0,
                this.Animation.play()),
                cc.RedT.setting.baucua.time_remain = 72,
                this.playTime()),
                void 0 !== t.notice && this.addNotice(t.notice)
            },
            playTime: function() {
                void 0 !== this.timeInterval && clearInterval(this.timeInterval),
                this.timeInterval = setInterval(function() {
                    if (cc.RedT.setting.baucua.time_remain > 61) {
                        var t = n.numberPad(cc.RedT.setting.baucua.time_remain - 62, 2);
                        this.labelTime.node.color = cc.Color.RED,
                        this.labelTime.string = t,
                        this.titleTime.string = "Xem phi\xean",
                        cc.RedT.setting.baucua.time_remain < 66 && (this.Animation.node.active = !1)
                    } else if (this.Animation.node.active = !1,
                    cc.RedT.setting.baucua.regOpen && 61 == cc.RedT.setting.baucua.time_remain && this.resetData(),
                    this.titleTime.string = "\u0110\u1eb7t c\u01b0\u1ee3c",
                    cc.RedT.setting.baucua.time_remain > 0) {
                        var e = n.numberPad(cc.RedT.setting.baucua.time_remain - 1, 2);
                        this.labelTime.string = e,
                        this.labelTime.node.color = cc.Color.WHITE
                    } else
                        clearInterval(this.timeInterval);
                    cc.RedT.setting.baucua.time_remain--
                }
                .bind(this), 1e3)
            },
            nextRealTime: function() {
                if (cc.RedT.setting.baucua.time_remain > 61) {
                    var t = n.numberPad(cc.RedT.setting.baucua.time_remain - 62, 2);
                    this.labelTime.node.color = cc.Color.RED,
                    this.labelTime.string = n.numberPad(t, 2),
                    this.titleTime.string = "Xem phi\xean"
                } else if (this.titleTime.string = "\u0110\u1eb7t c\u01b0\u1ee3c",
                cc.RedT.setting.baucua.time_remain > 0) {
                    t = n.numberPad(cc.RedT.setting.baucua.time_remain - 1, 2);
                    this.labelTime.string = t,
                    this.labelTime.node.color = cc.Color.WHITE
                }
            },
            logLVHandling: function(t) {
                this.logHuou.string = n.numberWithCommas(t[0]),
                this.logBau.string = n.numberWithCommas(t[1]),
                this.logGa.string = n.numberWithCommas(t[2]),
                this.logCa.string = n.numberWithCommas(t[3]),
                this.logCua.string = n.numberWithCommas(t[4]),
                this.logTom.string = n.numberWithCommas(t[5])
            },
            DataHandling: function(t) {
                this.red ? (void 0 !== t.redHuou && this.linhVat[0].totallCuoc(t.redHuou),
                void 0 !== t.redBau && this.linhVat[1].totallCuoc(t.redBau),
                void 0 !== t.redGa && this.linhVat[2].totallCuoc(t.redGa),
                void 0 !== t.redCa && this.linhVat[3].totallCuoc(t.redCa),
                void 0 !== t.redCua && this.linhVat[4].totallCuoc(t.redCua),
                void 0 !== t.redTom && this.linhVat[5].totallCuoc(t.redTom),
                void 0 !== t.meRedHuou && this.linhVat[0].meCuoc(t.meRedHuou),
                void 0 !== t.meRedBau && this.linhVat[1].meCuoc(t.meRedBau),
                void 0 !== t.meRedGa && this.linhVat[2].meCuoc(t.meRedGa),
                void 0 !== t.meRedCa && this.linhVat[3].meCuoc(t.meRedCa),
                void 0 !== t.meRedCua && this.linhVat[4].meCuoc(t.meRedCua),
                void 0 !== t.meRedTom && this.linhVat[5].meCuoc(t.meRedTom)) : (void 0 !== t.xuHuou && this.linhVat[0].totallCuoc(t.xuHuou),
                void 0 !== t.xuBau && this.linhVat[1].totallCuoc(t.xuBau),
                void 0 !== t.xuGa && this.linhVat[2].totallCuoc(t.xuGa),
                void 0 !== t.xuCa && this.linhVat[3].totallCuoc(t.xuCa),
                void 0 !== t.xuCua && this.linhVat[4].totallCuoc(t.xuCua),
                void 0 !== t.xuTom && this.linhVat[5].totallCuoc(t.xuTom),
                void 0 !== t.meXuHuou && this.linhVat[0].meCuoc(t.meXuHuou),
                void 0 !== t.meXuBau && this.linhVat[1].meCuoc(t.meXuBau),
                void 0 !== t.meXuGa && this.linhVat[2].meCuoc(t.meXuGa),
                void 0 !== t.meXuCa && this.linhVat[3].meCuoc(t.meXuCa),
                void 0 !== t.meXuCua && this.linhVat[4].meCuoc(t.meXuCua),
                void 0 !== t.meXuTom && this.linhVat[5].meCuoc(t.meXuTom))
            },
            unSelect: function() {
                Promise.all(this.linhVat.map(function(t) {
                    t.unSelect()
                }))
            },
            resetData: function() {
                var t = this
                  , e = Object.keys(cc.RedT.setting.baucua.data);
                Promise.all(e.map(function(t) {
                    return cc.RedT.setting.baucua.data[t] = 0
                })).then(function(e) {
                    t.DataHandling(cc.RedT.setting.baucua.data)
                }),
                this.unSelect()
            },
            newGame: function() {
                cc.RedT.setting.baucua.regOpen = !1,
                void 0 !== this.timeInterval && clearInterval(this.timeInterval)
            },
            status: function(t) {
                setTimeout(function() {
                    var i = void 0 !== t.totalwin ? t.totalwin : t.win ? t.bet : 0;
                    if (!this.isNan && i > 0) {
                        var e = new cc.Node;
                        e.addComponent(cc.Label),
                        (e = e.getComponent(cc.Label)).string = "+" + r.numberWithCommas(i),
                        e.font = this.fontCong,
                        e.lineHeight = 130,
                        e.fontSize = 22,
                        e.node.position = cc.v2(t.select ? -252 : 252, -50),
                        this.notice.addChild(e.node),
                        e.node.runAction(cc.sequence(cc.moveTo(3, cc.v2(t.select ? -252 : 252, 130)), cc.callFunc(function() {
                            this.node.destroy()
                        }, e)))
                    }
                    i > 0 && cc.RedT.audio && cc.RedT.audio.playEf && cc.RedT.audio.playEf("moneywin"),
                    cc.RedT.send({
                        user: {
                            updateCoint: !0
                        }
                    }),
                    cc.RedT.send({
                        taixiu: {
                            get_new: !0
                        }
                    })
                }
                .bind(this), 2e3)
            },
            /*statusCanCau: function(t) {
                if (void 0 !== t.tralai && t.tralai > 0) {
                    var e = new cc.Node;
                    e.addComponent(cc.Label),
                    (e = e.getComponent(cc.Label)).string = "+" + r.numberWithCommas(t.tralai),
                    e.font = this.fontCong,
                    e.lineHeight = 130,
                    e.fontSize = 22,
                    e.node.position = cc.v2(t.select ? -252 : 252, -50),
                    this.notice.addChild(e.node),
                    e.node.runAction(cc.sequence(cc.moveTo(3, cc.v2(t.select ? -252 : 252, 130)), cc.callFunc(function() {
                        this.node.destroy()
                    }, e))),
                    t.isLechTai ? void 0 !== t.totalMeRed && (this.myLeft.string = r.numberWithCommas(r.getOnlyNumberInString(this.myLeft.string) - t.tralai)) : void 0 !== t.totalMeRed && (this.myRight.string = r.numberWithCommas(r.getOnlyNumberInString(this.myRight.string) - t.tralai))
                }
            },
            updatePlayerTX: function(t) {
                t.isLechTai ? (this.playerLeft.string = r.numberWithCommas(t.totalPlayerAfterBack),
                this.totalRight.string = r.numberWithCommas(t.totalRed),
                this.totalLeft.string = r.numberWithCommas(t.totalRed)) : (this.playerRight.string = r.numberWithCommas(t.totalPlayerAfterBack),
                this.totalLeft.string = r.numberWithCommas(t.totalRed),
                this.totalRight.string = r.numberWithCommas(t.totalRed))
            },
            showCanCau: function(t) {
                //this.dangCanKeo.active = !0,
                this.timeCuoc.node.active = !1
            },*/
            zoom: function(t) {
                1.2 == this.main.getScale() ? (this.main.setScale(1, 1),
                this.btnScaleIn.active = !0,
                this.btnScaleOut.active = !1) : (this.main.setScale(1.2, 1.2),
                this.btnScaleIn.active = !1,
                this.btnScaleOut.active = !0)
            }
        }),
        cc._RF.pop()
    }
    , {
        BrowserUtil: "BrowserUtil",
        Helper: "Helper",
        TaiXiuBoard: "TaiXiuBoard",
        TaiXiuChat: "TaiXiuChat",
        TaiXiu_efScale: "TaiXiu_efScale"
    }],
    TaiXiuThongKe: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "44a1auDXjdMUYNeCt2i6vXW", "TaiXiuThongKe"),
        cc.Class({
            extends: cc.Component,
            properties: {
                background: {
                    default: null,
                    type: cc.Node
                },
                header: {
                    default: null,
                    type: cc.Node
                },
                body: {
                    default: null,
                    type: cc.Node
                },
                nodeTaiXiu: {
                    default: null,
                    type: cc.Node
                },
                nodeChanLe: {
                    default: null,
                    type: cc.Node
                },
                KetQuaLeft: {
                    default: null,
                    type: cc.Label
                },
                KetQuaRight: {
                    default: null,
                    type: cc.Label
                },
                KetQuaDot: {
                    default: null,
                    type: cc.Node
                },
                DiemSoCel: {
                    default: null,
                    type: cc.Node
                },
                DiemSoLeft: {
                    default: null,
                    type: cc.Label
                },
                DiemSoRight: {
                    default: null,
                    type: cc.Label
                },
                node1: {
                    default: null,
                    type: cc.Node
                },
                node2: {
                    default: null,
                    type: cc.Node
                },
                dice1_line: {
                    default: null,
                    type: cc.Graphics
                },
                dice2_line: {
                    default: null,
                    type: cc.Graphics
                },
                dice3_line: {
                    default: null,
                    type: cc.Graphics
                },
                tong_line: {
                    default: null,
                    type: cc.Graphics
                },
                dice1_dot: {
                    default: null,
                    type: cc.Node
                },
                dice2_dot: {
                    default: null,
                    type: cc.Node
                },
                dice3_dot: {
                    default: null,
                    type: cc.Node
                },
                tong_dot: {
                    default: null,
                    type: cc.Node
                },
                line_dotT: {
                    default: null,
                    type: cc.Node
                },
                line_dot1: {
                    default: null,
                    type: cc.Node
                },
                line_dot2: {
                    default: null,
                    type: cc.Node
                },
                line_dot3: {
                    default: null,
                    type: cc.Node
                }
            },
            init: function(t) {
                var e = this;
                this.RedT = t,
                void 0 !== cc.RedT.setting.taixiu.tk_position && (this.node.position = cc.RedT.setting.taixiu.tk_position),
                void 0 !== cc.RedT.setting.taixiu.tk_active && (this.node.active = cc.RedT.setting.taixiu.tk_active),
                Promise.all(this.KetQuaDot.children.map(function(t) {
                    return t.getComponent(cc.Sprite)
                })).then(function(t) {
                    e.KetQuaDot = t
                }),
                Promise.all(this.DiemSoCel.children.map(function(t) {
                    return t.RedT = Promise.all(t.children.map(function(t) {
                        return t.text = t.children[0].getComponent(cc.Label),
                        t
                    })),
                    t.RedT.then(function(e) {
                        t.RedT = e
                    }),
                    t
                })).then(function(t) {
                    e.DiemSoCel = t
                }),
                Promise.all(this.dice1_dot.children.map(function(t) {
                    return t.text = t.children[0].getComponent(cc.Label),
                    t
                })).then(function(t) {
                    e.dice1_dots = t
                }),
                Promise.all(this.dice2_dot.children.map(function(t) {
                    return t.text = t.children[0].getComponent(cc.Label),
                    t
                })).then(function(t) {
                    e.dice2_dots = t
                }),
                Promise.all(this.dice3_dot.children.map(function(t) {
                    return t.text = t.children[0].getComponent(cc.Label),
                    t
                })).then(function(t) {
                    e.dice3_dots = t
                }),
                Promise.all(this.tong_dot.children.map(function(t) {
                    return t.text = t.children[0].getComponent(cc.Label),
                    t
                })).then(function(t) {
                    e.tong_dots = t
                })
            },
            onLoad: function() {
                var t = this;
                this.ttOffset = null,
                Promise.all(this.header.children.map(function(t) {
                    return t.getComponent("itemContentMenu")
                })).then(function(e) {
                    t.header = e
                })
            },
            onEnable: function() {
                this.background.on(cc.Node.EventType.TOUCH_START, this.eventStart, this),
                this.background.on(cc.Node.EventType.TOUCH_MOVE, this.eventMove, this),
                this.background.on(cc.Node.EventType.TOUCH_END, this.eventEnd, this),
                this.background.on(cc.Node.EventType.TOUCH_CANCEL, this.eventEnd, this),
                this.background.on(cc.Node.EventType.MOUSE_ENTER, this.setTop, this)
            },
            onDisable: function() {
                this.background.off(cc.Node.EventType.TOUCH_START, this.eventStart, this),
                this.background.off(cc.Node.EventType.TOUCH_MOVE, this.eventMove, this),
                this.background.off(cc.Node.EventType.TOUCH_END, this.eventEnd, this),
                this.background.off(cc.Node.EventType.TOUCH_CANCEL, this.eventEnd, this),
                this.background.off(cc.Node.EventType.MOUSE_ENTER, this.setTop, this)
            },
            onChangerGame: function() {
                this.nodeTaiXiu.active = !this.nodeTaiXiu.active,
                this.nodeChanLe.active = !this.nodeChanLe.active
            },
            eventStart: function(t) {
                this.setTop(),
                this.ttOffset = cc.v2(t.touch.getLocationX() - this.node.position.x, t.touch.getLocationY() - this.node.position.y)
            },
            eventMove: function(t) {
                this.node.position = cc.v2(t.touch.getLocationX() - this.ttOffset.x, t.touch.getLocationY() - this.ttOffset.y)
            },
            eventEnd: function() {
                cc.RedT.setting.taixiu.tk_position = this.node.position
            },
            setTop: function() {
                this.node.parent.insertChild(this.node),
                this.RedT.setTop()
            },
            onSelectHeader: function(t, e) {
                Promise.all(this.header.map(function(t) {
                    t.node.name == e ? t.select() : t.unselect()
                })),
                Promise.all(this.body.children.map(function(t) {
                    t.name == e ? t.active = !0 : t.active = !1
                }))
            },
            onToggleClick: function() {
                cc.RedT.audio.playClick(),
                this.setTop(),
                this.node.active = cc.RedT.setting.taixiu.tk_active = !this.node.active
            },
            onChangerClick: function() {
                this.node1.active = !this.node1.active,
                this.node2.active = !this.node2.active
            },
            draw: function(t, e, i) {
                t.clear();
                for (var n = i.length, o = 0; o < n; o++) {
                    var c = e[o]
                      , s = i[o];
                    c.text.string = s.dice,
                    c.position = cc.v2(c.position.x, s.y),
                    0 === o ? t.moveTo(s.x, s.y) : t.lineTo(s.x, s.y)
                }
                t.stroke()
            },
            draw_Tong: function(t, e) {
                t.clear();
                for (var i = 0, n = e.length; i < n; i++) {
                    var o = e[i]
                      , c = this.tong_dots[i];
                    0 === i ? t.moveTo(o.x, o.y) : t.lineTo(o.x, o.y),
                    c.text.string = o.tong,
                    c.text.node.color = this.RedT.TX_Main.taixiu ? o.tong > 10 ? cc.Color.WHITE : cc.Color.BLACK : o.tong % 2 ? cc.Color.WHITE : cc.Color.BLACK,
                    c.position = cc.v2(c.position.x, o.y),
                    c.color = this.RedT.TX_Main.taixiu ? o.tong > 10 ? cc.Color.BLACK : cc.Color.WHITE : o.tong % 2 ? cc.Color.BLACK : cc.Color.YELLOW
                }
                t.stroke()
            },
            lineAc: function(t, e) {
                this.dice1_dots[t].active = e,
                this.dice2_dots[t].active = e,
                this.dice3_dots[t].active = e,
                this.tong_dots[t].active = e
            },
            showLineTong: function() {
                cc.RedT.audio.playClick(),
                this.tong_dot.active = !this.tong_dot.active,
                this.tong_line.node.active = !this.tong_line.node.active,
                this.line_dotT.active = !this.line_dotT.active
            },
            showLineDice1: function() {
                cc.RedT.audio.playClick(),
                this.dice1_dot.active = !this.dice1_dot.active,
                this.dice1_line.node.active = !this.dice1_line.node.active,
                this.line_dot1.active = !this.line_dot1.active
            },
            showLineDice2: function() {
                cc.RedT.audio.playClick(),
                this.dice2_dot.active = !this.dice2_dot.active,
                this.dice2_line.node.active = !this.dice2_line.node.active,
                this.line_dot2.active = !this.line_dot2.active
            },
            showLineDice3: function() {
                cc.RedT.audio.playClick(),
                this.dice3_dot.active = !this.dice3_dot.active,
                this.dice3_line.node.active = !this.dice3_line.node.active,
                this.line_dot3.active = !this.line_dot3.active
            }
        }),
        cc._RF.pop()
    }
    , {}],
    TaiXiuTop: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "5c979o56KBFA7IxEoBHBpgJ", "TaiXiuTop");
        var n = t("Helper");
        cc.Class({
            extends: cc.Component,
            properties: {
                background: {
                    default: null,
                    type: cc.Node
                },
                scrollview: {
                    default: null,
                    type: cc.ScrollView
                },
                item: {
                    default: null,
                    type: cc.Prefab
                },
                title: {
                    default: null,
                    type: cc.Label
                },
                game: {
                    default: null,
                    type: cc.Label
                },
                cRed: {
                    default: null,
                    type: cc.Node
                },
                cXu: {
                    default: null,
                    type: cc.Node
                }
            },
            init: function(t) {
                this.RedT = t,
                void 0 !== cc.RedT.setting.taixiu.top_position && (this.node.position = cc.RedT.setting.taixiu.top_position),
                void 0 !== cc.RedT.setting.taixiu.top_active && (this.node.active = cc.RedT.setting.taixiu.top_active)
            },
            onLoad: function() {
                this.ttOffset = null,
                this.taixiu = this.red = !0
            },
            onEnable: function() {
                this.background.on(cc.Node.EventType.TOUCH_START, this.eventStart, this),
                this.background.on(cc.Node.EventType.TOUCH_MOVE, this.eventMove, this),
                this.background.on(cc.Node.EventType.TOUCH_END, this.eventEnd, this),
                this.background.on(cc.Node.EventType.TOUCH_CANCEL, this.eventEnd, this),
                this.background.on(cc.Node.EventType.MOUSE_ENTER, this.setTop, this),
                this.get_data()
            },
            onDisable: function() {
                this.background.off(cc.Node.EventType.TOUCH_START, this.eventStart, this),
                this.background.off(cc.Node.EventType.TOUCH_MOVE, this.eventMove, this),
                this.background.off(cc.Node.EventType.TOUCH_END, this.eventEnd, this),
                this.background.off(cc.Node.EventType.TOUCH_CANCEL, this.eventEnd, this),
                this.background.off(cc.Node.EventType.MOUSE_ENTER, this.setTop, this)
            },
            eventStart: function(t) {
                this.setTop(),
                this.ttOffset = cc.v2(t.touch.getLocationX() - this.node.position.x, t.touch.getLocationY() - this.node.position.y)
            },
            eventMove: function(t) {
                this.node.position = cc.v2(t.touch.getLocationX() - this.ttOffset.x, t.touch.getLocationY() - this.ttOffset.y)
            },
            eventEnd: function() {
                cc.RedT.setting.taixiu.top_position = this.node.position
            },
            setTop: function() {
                this.node.parent.insertChild(this.node),
                this.RedT.setTop()
            },
            toggle: function() {
                this.setTop(),
                cc.RedT.audio.playClick(),
                this.node.active = cc.RedT.setting.taixiu.top_active = !this.node.active
            },
            onChangerGame: function() {
                this.taixiu = !this.taixiu,
                this.game.string = this.taixiu ? "Ch\u1eb5n L\u1ebb" : "T\xe0i X\u1ec9u",
                this.title.string = this.taixiu ? "TOP T\xc0I X\u1ec8U" : "TOP CH\u1eb4N L\u1eba",
                this.get_data()
            },
            onChangerRed: function() {
                this.red = !this.red,
                this.cRed.active = !this.cRed.active,
                this.cXu.active = !this.cXu.active,
                this.get_data()
            },
            get_data: function() {
                cc.RedT.send({
                    taixiu: {
                        get_top: {
                            red: this.red,
                            taixiu: this.taixiu
                        }
                    }
                })
            },
            onData: function(t) {
                this.scrollview.content.destroyAllChildren();
                var e = this;
                Promise.all(t.map(function(t, i) {
                    var o = cc.instantiate(e.item)
                      , c = o.getComponent("TaiXiuLichSu_item");
                    c.time.string = i + 1,
                    c.phien.string = t.name,
                    c.dat.string = n.numberWithCommas(t.bet),
                    c.node.children[0].active = i % 2,
                    e.scrollview.content.addChild(o)
                }))
            }
        }),
        cc._RF.pop()
    }
    , {
        Helper: "Helper"
    }],
    /*TaiXiu_CanKeo: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "49343BWGbpJ659ZD5pIgFsV", "TaiXiu_CanKeo"),
        cc.Class({
            extends: cc.Component,
            init: function(t) {
                this.RedT = t
            },
            onLoad: function() {
                this.ttOffset = null
            },
            onEnable: function() {},
            onDisable: function() {},
            eventStart: function(t) {
                this.setTop(),
                this.ttOffset = cc.v2(t.touch.getLocationX() - this.node.position.x, t.touch.getLocationY() - this.node.position.y)
            },
            eventMove: function(t) {
                this.node.position = cc.v2(t.touch.getLocationX() - this.ttOffset.x, t.touch.getLocationY() - this.ttOffset.y)
            },
            eventEnd: function() {},
            setTop: function() {
                this.RedT.setTop()
            }
        }),
        cc._RF.pop()
    }
    , {}],*/
    TaiXiu_DiaNan: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "48692rupkxLUqFjhMjk6S43", "TaiXiu_DiaNan"),
        cc.Class({
            extends: cc.Component,
            init: function(t) {
                this.RedT = t
            },
            onLoad: function() {
                this.ttOffset = null
            },
            onEnable: function() {
                this.node.on(cc.Node.EventType.TOUCH_START, this.eventStart, this),
                this.node.on(cc.Node.EventType.TOUCH_MOVE, this.eventMove, this),
                this.node.on(cc.Node.EventType.TOUCH_END, this.eventEnd, this),
                this.node.on(cc.Node.EventType.TOUCH_CANCEL, this.eventEnd, this),
                this.node.on(cc.Node.EventType.MOUSE_ENTER, this.setTop, this)
            },
            onDisable: function() {
                this.node.off(cc.Node.EventType.TOUCH_START, this.eventStart, this),
                this.node.off(cc.Node.EventType.TOUCH_MOVE, this.eventMove, this),
                this.node.off(cc.Node.EventType.TOUCH_END, this.eventEnd, this),
                this.node.off(cc.Node.EventType.TOUCH_CANCEL, this.eventEnd, this),
                this.node.off(cc.Node.EventType.MOUSE_ENTER, this.setTop, this)
            },
            eventStart: function(t) {
                this.setTop(),
                this.ttOffset = cc.v2(t.touch.getLocationX() - this.node.position.x, t.touch.getLocationY() - this.node.position.y)
            },
            eventMove: function(t) {
                this.node.position = cc.v2(t.touch.getLocationX() - this.ttOffset.x, t.touch.getLocationY() - this.ttOffset.y)
            },
            eventEnd: function() {},
            setTop: function() {
                this.RedT.setTop()
            }
        }),
        cc._RF.pop()
    }
    , {}],
    TaiXiu_efScale: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "1dcc4TRp5REZa8M+IY8ljzM", "TaiXiu_efScale"),
        cc.Class({
            extends: cc.Component,
            play: function() {
                this.node.runAction(cc.repeatForever(cc.sequence(cc.scaleTo(.15, .85), cc.scaleTo(.15, 1.15))))
            },
            stop: function() {
                this.node.stopAllActions(),
                this.node.scale = 1
            }
        }),
        cc._RF.pop()
    }
    , {}],
    TaiXiu: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "72234cg0ORLl7lPDSiermrl", "TaiXiu");
        var n = t("TaiXiuMain")
          , o = t("TaiXiuThongKe")
          , c = t("TaiXiuTop");
        cc.Class({
            extends: cc.Component,
            properties: {
                TX_Main: n,
                TX_ThongKe: o,
                TX_Top: c,
                board: !0
            },
            init: function(t) {
                cc.RedT.setting.taixiu = cc.RedT.setting.taixiu || {
                    getLogs: !1
                },
                this.TX_LichSu = t.Dialog.TaiXiuLichSu,
                this.TX_LichSuPhien = t.Dialog.TaiXiuLichSuPhien,
                this.TX_Main.init(this),
                this.TX_ThongKe.init(this),
                this.TX_Top.init(this),
                "true" == localStorage.getItem("taixiu") && (this.node.active = !0)
            },
            onEnable: function() {
                this.regEvent(!0)
            },
            onDisable: function() {
                this.regEvent(!1)
            },
            regEvent: function(t) {
                cc.RedT.send({
                    taixiu: cc.RedT.setting.taixiu.getLogs ? {
                        view: t
                    } : {
                        view: t,
                        getLogs: !0
                    }
                })
            },
            setTop: function() {
                this.node.parent.insertChild(this.node)
            },
            openGame: function(t) {
                var e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "1";
                cc.RedT.audio.playClick(),
                cc.RedT.IS_LOGIN ? (this.TX_Main.initGame("1" == e),
                this.node.active = !0,
                localStorage.setItem("taixiu", !0),
                this.setTop()) : cc.RedT.inGame.dialog.showSignIn()
            },
            closeGame: function() {
                cc.RedT.audio.playUnClick(),
                this.node.active = this.TX_Top.node.active = this.TX_ThongKe.node.active = this.TX_Main.TX_Board.node.active = !1,
                localStorage.setItem("taixiu", !1)
            },
            newGame: function() {
                this.TX_ThongKe.node.active = this.TX_Main.TX_Board.node.active = !1,
                this.TX_Main.setDefautl()
            },
            signIn: function() {
                !this.node.active && (this.TX_Main.nodeTimePopup.active = !0)
            }
        }),
        cc._RF.pop()
    }
    , {
        TaiXiuMain: "TaiXiuMain",
        TaiXiuThongKe: "TaiXiuThongKe",
        TaiXiuTop: "TaiXiuTop"
    }],
    TamHung_bonus_item: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "41d44OoMtBBS5sseW0BdC7f", "TamHung_bonus_item"),
        cc.Class({
            extends: cc.Component,
            properties: {
                open: cc.Node,
                close: cc.Node,
                text: cc.Label
            }
        }),
        cc._RF.pop()
    }
    , {}],
    TamHung_dialog: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "3242ahGu+xMooMKVtORzcRm", "TamHung_dialog");
        var n = t("TamHung_history")
          , o = t("TamHung_top");
        cc.Class({
            extends: cc.Component,
            properties: {
                history: n,
                top: o
            },
            init: function() {
                this.actionShow = cc.spawn(cc.scaleTo(.5, 1).easing(cc.easeBackOut(2.5)), cc.fadeTo(.5, 255)),
                this.objShow = null,
                this.objTmp = null
            },
            onClickBack: function() {
                cc.RedT.audio.playUnClick(),
                this.onBack()
            },
            onBack: function() {
                null != this.objShow ? void 0 == this.objShow.previous || null == this.objShow.previous ? (this.objShow.active = !1,
                this.node.active = !1,
                this.objShow = null) : (this.objTmp = this.objShow,
                this.objShow = this.objShow.previous,
                this.objTmp.previous = null,
                this.objTmp.active = !1,
                this.objShow.active = !0,
                this.objTmp = null) : this.node.active = !1
            },
            onClosePrevious: function(t) {
                void 0 !== t.previous && null !== t.previous && (this.onClosePrevious(t.previous),
                delete t.previous),
                t.active = !1
            },
            onCloseDialog: function() {
                null != this.objShow ? void 0 == this.objShow.previous || null == this.objShow.previous ? (this.objShow.active = this.node.active = !1,
                this.objShow = null) : (this.onClosePrevious(this.objShow.previous),
                this.objShow.active = this.node.active = !1,
                delete this.objShow.previous,
                this.objShow = null) : this.node.active = !1
            },
            resetSizeDialog: function(t) {
                t.stopAllActions(),
                t.scale = .5,
                t.opacity = 0
            },
            showHistory: function() {
                this.history.node.previous = this.objShow,
                this.node.active = this.history.node.active = !0,
                this.objShow = this.history.node
            },
            showTop: function() {
                this.node.active = this.top.node.active = !0,
                this.objShow = this.top.node
            }
        }),
        cc._RF.pop()
    }
    , {
        TamHung_history: "TamHung_history",
        TamHung_top: "TamHung_top"
    }],
    TamHung_history: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "54c92+ps1BERo+D70OiEi9L", "TamHung_history");
        var n = t("Helper");
        cc.Class({
            extends: cc.Component,
            properties: {
                page: cc.Prefab,
                content: cc.Node,
                cointRed: cc.Node,
                cointXu: cc.Node,
                red: !0
            },
            onLoad: function() {
                var t = this
                  , e = cc.instantiate(this.page);
                e.y = -315,
                this.node.addChild(e),
                this.page = e.getComponent("Pagination"),
                Promise.all(this.content.children.map(function(t) {
                    return t.getComponent("VQRed_history_item")
                })).then(function(e) {
                    t.content = e
                }),
                this.page.init(this)
            },
            onEnable: function() {
                this.get_data()
            },
            onDisable: function() {},
            get_data: function() {
                var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
                cc.RedT.send({
                    g: {
                        tamhung: {
                            log: {
                                red: this.red,
                                page: t
                            }
                        }
                    }
                })
            },
            changerCoint: function() {
                this.red = !this.red,
                this.cointRed.active = !this.cointRed.active,
                this.cointXu.active = !this.cointXu.active,
                this.get_data()
            },
            onData: function(t) {
                this.page.onSet(t.page, t.kmess, t.total),
                Promise.all(this.content.map(function(e, i) {
                    var o = t.data[i];
                    void 0 !== o ? (e.node.active = !0,
                    e.time.string = n.getStringDateByTime(o.time),
                    e.phien.string = o.id,
                    e.cuoc.string = n.numberWithCommas(o.bet),
                    e.line.string = o.kq + " D\xf2ng",
                    e.win.string = n.numberWithCommas(o.win)) : e.node.active = !1
                }))
            }
        }),
        cc._RF.pop()
    }
    , {
        Helper: "Helper"
    }],
    TamHung_item: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "993b8dz2upHU5/8IOAHCPS2", "TamHung_item"),
        cc.Class({
            extends: cc.Component,
            properties: {
                icons: {
                    default: [],
                    type: cc.Prefab
                }
            },
            init: function(t) {
                this.RedT = t
            },
            random: function() {
                var t = 7 * Math.random() >> 0;
                return this.setIcon(t),
                t
            },
            setIcon: function(t) {
                var e = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                this.node.removeAllChildren();
                var i = cc.instantiate(this.icons[t]);
                this.node.addChild(i),
                e && (this.data = t)
            }
        }),
        cc._RF.pop()
    }
    , {}],
    TamHung_lines: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "6ee12zYBipMUILNCNzZtku/", "TamHung_lines");
        var n = t("Helper");
        cc.Class({
            extends: cc.Component,
            properties: {
                nodeEfLine: cc.Node,
                nodeLine: cc.Node,
                mainLine: cc.Node
            },
            init: function(t) {
                var e = this;
                this.lines = {
                    1: [1, 1, 1, 1, 1],
                    2: [0, 0, 0, 0, 0],
                    3: [2, 2, 2, 2, 2],
                    4: [1, 1, 0, 1, 1],
                    5: [1, 1, 2, 1, 1],
                    6: [0, 0, 1, 0, 0],
                    7: [2, 2, 1, 2, 2],
                    8: [0, 2, 0, 2, 0],
                    9: [2, 0, 2, 0, 2],
                    10: [1, 0, 2, 0, 1],
                    11: [2, 1, 0, 1, 2],
                    12: [0, 1, 2, 1, 0],
                    13: [1, 2, 1, 0, 1],
                    14: [1, 0, 1, 2, 1],
                    15: [2, 1, 1, 1, 2],
                    16: [0, 1, 1, 1, 0],
                    17: [1, 2, 2, 2, 1],
                    18: [1, 0, 0, 0, 1],
                    19: [2, 2, 1, 0, 0],
                    20: [0, 0, 1, 2, 2]
                },
                this.RedT = t;
                var i = this;
                Promise.all(this.mainLine.children.map(function(t) {
                    return t.getComponent("TamHung_main_line").init(i.RedT)
                })).then(function(t) {
                    e.mainLine = t
                }),
                this.selectAll(null, "1")
            },
            onOpen: function() {
                cc.RedT.audio.playClick(),
                this.node.active = !0
            },
            onClose: function() {
                cc.RedT.audio.playUnClick(),
                this.node.active && this.data.length < 1 ? this.RedT.addNotice("Ch\u1ecdn \xedt nh\u1ea5t 1 d\xf2ng") : this.node.active = !1
            },
            select: function(t) {
                var e = t.target;
                e.children[0].active ? (e.children[0].active = !1,
                e.children[1].active = !0) : (e.children[0].active = !0,
                e.children[1].active = !1),
                this.check()
            },
            check: function() {
                var t = this;
                Promise.all(this.nodeLine.children.map(function(t, e) {
                    return t.children[0].active ? e + 1 : void 0
                })).then(function(e) {
                    Promise.all(e.filter(function(t) {
                        return void 0 !== t
                    })).then(function(e) {
                        t.data = e,
                        t.RedT.labelLine.string = e.length,
                        t.RedT.tong.string = n.numberWithCommas(e.length * n.getOnlyNumberInString(t.RedT.bet.string))
                    })
                })
            },
            selectChan: function() {
                var t = this;
                Promise.all(this.nodeLine.children.map(function(t, e) {
                    var i = e + 1;
                    if (!(i % 2))
                        return t.children[0].active = !1,
                        t.children[1].active = !0,
                        i;
                    t.children[0].active = !0,
                    t.children[1].active = !1
                })).then(function(e) {
                    Promise.all(e.filter(function(t) {
                        return void 0 !== t
                    })).then(function(e) {
                        t.data = e,
                        t.RedT.labelLine.string = e.length,
                        t.RedT.tong.string = n.numberWithCommas(e.length * n.getOnlyNumberInString(t.RedT.bet.string))
                    })
                })
            },
            selectLe: function() {
                var t = this;
                Promise.all(this.nodeLine.children.map(function(t, e) {
                    var i = e + 1;
                    if (i % 2)
                        return t.children[0].active = !1,
                        t.children[1].active = !0,
                        i;
                    t.children[0].active = !0,
                    t.children[1].active = !1
                })).then(function(e) {
                    Promise.all(e.filter(function(t) {
                        return void 0 !== t
                    })).then(function(e) {
                        t.data = e,
                        t.RedT.labelLine.string = e.length,
                        t.RedT.tong.string = n.numberWithCommas(e.length * n.getOnlyNumberInString(t.RedT.bet.string))
                    })
                })
            },
            selectAll: function(t, e) {
                var i = this;
                Promise.all(this.nodeLine.children.map(function(t, i) {
                    var n = "1" == e;
                    return t.children[0].active = n,
                    t.children[1].active = !n,
                    n ? i + 1 : void 0
                })).then(function(t) {
                    Promise.all(t.filter(function(t, e) {
                        return void 0 !== t
                    })).then(function(t) {
                        i.data = t,
                        i.RedT.labelLine.string = t.length,
                        i.RedT.tong.string = n.numberWithCommas(t.length * n.getOnlyNumberInString(i.RedT.bet.string))
                    })
                })
            }
        }),
        cc._RF.pop()
    }
    , {
        Helper: "Helper"
    }],
    TamHung_main_line: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "e41fbzeEnxFFZpTHsY5k5xb", "TamHung_main_line"),
        cc.Class({
            extends: cc.Component,
            init: function(t) {
                return this.RedT = t,
                this
            },
            onEnable: function() {
                this.node.on(cc.Node.EventType.MOUSE_ENTER, this.onhover, this),
                this.node.on(cc.Node.EventType.MOUSE_LEAVE, this.offhover, this)
            },
            onDisable: function() {
                this.node.off(cc.Node.EventType.MOUSE_ENTER, this.onhover, this),
                this.node.off(cc.Node.EventType.MOUSE_LEAVE, this.offhover, this)
            },
            onhover: function() {
                this.node.children[0].active = !0
            },
            offhover: function() {
                this.node.children[0].active = !1
            },
            onEf: function() {
                this.onhover(),
                this.node.pauseSystemEvents()
            },
            offEf: function() {
                this.offhover(),
                this.node.resumeSystemEvents()
            }
        }),
        cc._RF.pop()
    }
    , {}],
    TamHung_playBonus: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "ca093vAwc9M0LAnWEKrgD4c", "TamHung_playBonus");
        var n = t("Helper");
        cc.Class({
            extends: cc.Component,
            properties: {
                numberBonus: cc.Label,
                listBox: cc.Node,
                notice: cc.Node,
                numberWin: cc.Label
            },
            init: function(t) {
                this.RedT = t
            },
            onPlay: function() {
                this.reset(),
                this.node.active = !0,
                this.numberBonus.string = 10
            },
            onClickBox: function(t, e) {
                this.numberBonus.string && (cc.RedT.audio.playClick(),
                this.onSend(e))
            },
            closeNotice: function() {
                this.notice.active = this.node.active = !1,
                this.RedT.hieuUng()
            },
            onData: function(t) {
                if (void 0 !== t.box) {
                    var e = this.listBox.children[t.box];
                    e.children[0].active = !1,
                    e.children[1].active = e.children[2].active = !0,
                    e.children[2].getComponent(cc.Label).string = n.numberWithCommas(t.bet),
                    this.numberBonus.string = t.bonus
                }
                void 0 !== t.win && (this.notice.active = !0,
                this.numberWin.string = n.numberWithCommas(t.win),
                this.RedT.vuathang.string = n.numberWithCommas(1 * n.getOnlyNumberInString(this.RedT.vuathang.string) + t.win))
            },
            onSend: function(t) {
                cc.RedT.send({
                    g: {
                        tamhung: {
                            bonus: {
                                box: t
                            }
                        }
                    }
                })
            },
            reset: function() {
                Promise.all(this.listBox.children.map(function(t) {
                    t.children[0].active = !0,
                    t.children[1].active = t.children[2].active = !1
                }))
            }
        }),
        cc._RF.pop()
    }
    , {
        Helper: "Helper"
    }],
    TamHung_reel: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "e545fq3Rq1E3pVmCCgjeR9n", "TamHung_reel"),
        cc.Class({
            extends: cc.Component,
            init: function(t) {
                var e = this;
                this.RedT = t,
                this.icons = [];
                var i = this;
                Promise.all([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0].map(function(t, e) {
                    var n = cc.instantiate(i.RedT.iconPrefab);
                    return i.node.addChild(n),
                    (n = n.getComponent("TamHung_item")).init(i.RedT),
                    n
                })).then(function(t) {
                    e.icons = t,
                    e.icons[e.icons.length - 1].setIcon(e.icons[4].random()),
                    e.icons[e.icons.length - 2].setIcon(e.icons[3].random()),
                    e.icons[e.icons.length - 3].setIcon(e.icons[2].random()),
                    e.icons[e.icons.length - 4].setIcon(e.icons[1].random()),
                    e.icons[e.icons.length - 5].setIcon(e.icons[0].random())
                })
            },
            spin: function(t, e) {
                this.node.stopAllActions();
                var i = cc.moveTo(e, cc.v2(this.node.x, -(this.node.height - 382))).easing(cc.easeInOut(3))
                  , n = cc.callFunc(function() {
                    0 === t && this.RedT.copy(),
                    this.node.y = 0
                }, this);
                if (4 === t) {
                    var o = cc.callFunc(function() {
                        this.RedT.EF_vuathang(),
                        this.node.y = 0,
                        this.RedT.random(),
                        this.RedT.hieuUng()
                    }, this);
                    this.node.runAction(cc.sequence(cc.delayTime(.1 * t), i, o))
                } else
                    this.node.runAction(cc.sequence(cc.delayTime(.1 * t), i, n))
            },
            stop: function() {
                this.node.stopAllActions(),
                this.RedT.copy(),
                this.node.y = 0
            }
        }),
        cc._RF.pop()
    }
    , {}],
    TamHung_top: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "73648OCxmJKR6YBgnOzKRZa", "TamHung_top");
        var n = t("Helper");
        cc.Class({
            extends: cc.Component,
            properties: {
                item: cc.Prefab,
                content: cc.Node,
                cointRed: cc.Node,
                cointXu: cc.Node,
                red: !0
            },
            onEnable: function() {
                this.get_data()
            },
            get_data: function() {
                arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                cc.RedT.send({
                    g: {
                        tamhung: {
                            top: this.red
                        }
                    }
                })
            },
            changerCoint: function() {
                this.red = !this.red,
                this.cointRed.active = !this.cointRed.active,
                this.cointXu.active = !this.cointXu.active,
                this.get_data()
            },
            onData: function(t) {
                this.content.removeAllChildren();
                var e = this;
                Promise.all(t.map(function(t, i) {
                    var o = cc.instantiate(e.item)
                      , c = o.getComponent("VQRed_history_item");
                    c.time.string = n.getStringDateByTime(t.time),
                    c.phien.string = t.name,
                    c.cuoc.string = n.numberWithCommas(t.bet),
                    c.line.string = n.numberWithCommas(t.win),
                    c.win.string = 2 == t.type ? "N\u1ed5 H\u0169" : "Th\u1eafng l\u1edbn",
                    o.children[0].active = !(1 & i),
                    e.content.addChild(o)
                }))
            }
        }),
        cc._RF.pop()
    }
    , {
        Helper: "Helper"
    }],
    TamHung: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "183b7PV7kZCjKs6uIxokVn0", "TamHung");
        var n = t("Helper")
          , o = t("TamHung_reel")
          , c = t("TamHung_lines")
          , s = t("TamHung_playBonus")
          , a = t("Notice")
          , h = t("TamHung_dialog");
        cc.Class({
            extends: cc.Component,
            properties: {
                gameBonus: s,
                audioBG: cc.AudioSource,
                audioClick: cc.AudioSource,
                redhat: {
                    default: null,
                    type: cc.Node
                },
                reels: {
                    default: [],
                    type: o
                },
                icons: {
                    default: [],
                    type: cc.SpriteFrame
                },
                iconAudios: {
                    default: [],
                    type: cc.SpriteFrame
                },
                betString: {
                    default: [],
                    type: cc.String
                },
                iconPrefab: {
                    default: null,
                    type: cc.Prefab
                },
                BigWin: cc.Animation,
                BigWin_Label: cc.Label,
                NoHu: cc.Animation,
                NoHu_Label: cc.Label,
                EF_Bonus: cc.Animation,
                EF_Free: cc.Animation,
                buttonCoint: cc.Node,
                buttonLine: cc.Node,
                buttonSpin: cc.Node,
                buttonSpinSpeed: cc.Node,
                buttonFree: cc.Node,
                freeLabel: cc.Label,
                buttonAuto: cc.Node,
                buttonStop: cc.Node,
                buttonAudio: cc.Sprite,
                nodeRed: {
                    default: null,
                    type: cc.Node
                },
                nodeXu: {
                    default: null,
                    type: cc.Node
                },
                bet: {
                    default: null,
                    type: cc.Label
                },
                nodeNotice: {
                    default: null,
                    type: cc.Node
                },
                prefabNotice: {
                    default: null,
                    type: cc.Prefab
                },
                MiniPanel: cc.Prefab,
                loading: {
                    default: null,
                    type: cc.Node
                },
                notice: a,
                dialog: h,
                Line: c,
                hu: cc.Label,
                taikhoan: cc.Label,
                tong: cc.Label,
                vuathang: cc.Label,
                labelLine: cc.Label,
                bangThuong: cc.Node,
                efline: cc.Node,
                isAuto: !1,
                isSpin: !1,
                isFreeSpin: !1,
                isAudio: !1,
                red: !0,
                isSpeed: !1,
                isForceSpeed: !1,
                chonCuoc: cc.Node,
                game: cc.Node,
                hu100: cc.Label,
                hu1000: cc.Label,
                hu10000: cc.Label,
                fontThang: cc.Font,
                betSelect: 0
            },
            onLoad: function() {
                cc.RedT.inGame = this;
                var t = cc.instantiate(this.MiniPanel);
                cc.RedT.MiniPanel = t.getComponent("MiniPanel"),
                this.redhat.insertChild(t),
                this.BigWin.on("finished", this.BigWinFinish, this),
                this.BigWin.on("play", this.BigWinPlay, this),
                this.NoHu.on("finished", this.NoHuFinish, this),
                this.NoHu.on("play", this.NoHuPlay, this),
                this.EF_Bonus.on("finished", this.EF_BonusFinish, this),
                this.EF_Free.on("finished", this.EF_FreeFinish, this);
                var e = this;
                this.gameBonus.init(this),
                this.Line.init(this),
                this.dialog.init(),
                this.isAudio = !0,
                Promise.all(this.reels.map(function(t) {
                    t.init(e)
                })),
                cc.RedT.send({
                    scene: "tamhung"
                }),
                this.taikhoan.string = n.numberWithCommas(cc.RedT.user.red),
                this.speed = 400,
                this.onGetAllHu(),
                this.chonCuoc.active = !0,
                this.game.active = !1,
                this.resetSpin(),
                cc.RedT.isSoundBackground() && (cc.RedT.setSoundBackground(!0),
                this.playMusic())
            },
            OnChangerNhacNen: function() {
                this.isAudio ? (this.audioBG.volume = 0,
                this.audioClick.volume = 0,
                this.buttonAudio.spriteFrame = this.iconAudios[1],
                this.isAudio = !1) : (this.audioBG.volume = 1,
                this.audioClick.volume = 1,
                this.buttonAudio.spriteFrame = this.iconAudios[0],
                this.isAudio = !0)
            },
            BigWinPlay: function() {
                var t = cc.callFunc(function() {
                    cc.RedT.audio.playEf("megaWin"),
                    n.numberTo(this.BigWin_Label, 0, this.H_win, 2e3, !0)
                }, this);
                this.BigWin.node.runAction(cc.sequence(cc.delayTime(.3), t))
            },
            BigWinFinish: function() {
                this.isBigWin = !1,
                this.BigWin.node.active = !1,
                this.BigWin_Label.string = "",
                this.showLineWin(!1),
                this.hieuUng()
            },
            NoHuPlay: function() {
                var t = cc.callFunc(function() {
                    cc.RedT.audio.playEf("jackpot"),
                    n.numberTo(this.NoHu_Label, 0, this.H_win, 2e3, !0)
                }, this);
                this.NoHu.node.runAction(cc.sequence(cc.delayTime(.3), t))
            },
            NoHuFinish: function() {
                this.isNoHu = !1,
                this.NoHu.node.active = !1,
                this.NoHu_Label.string = "",
                this.isAuto && this.onAuto(),
                this.showLineWin(!1),
                this.hieuUng()
            },
            EF_BonusFinish: function() {
                this.isBonus = !1,
                this.EF_Bonus.node.active = !1,
                this.gameBonus.onPlay(),
                this.showLineWin(!1)
            },
            EF_FreeFinish: function() {
                this.isFree = !1,
                this.EF_Free.node.active = !1,
                this.showLineWin(!1),
                this.hieuUng()
            },
            EF_vuathang: function() {
                this.showLineWin(!0),
                this.vuathang.string = n.numberWithCommas(this.H_win),
                this.buttonFree.active = !!this.H_free,
                this.buttonSpin.active = !this.H_free,
                this.buttonSpinSpeed.active = !this.H_free,
                this.freeLabel.string = this.H_free
            },
            onChangerBet: function(t, e) {
                cc.RedT.IS_SOUND && this.audioClick.play(),
                this.bet.string = e,
                this.tong.string = n.numberWithCommas(this.Line.data.length * n.getOnlyNumberInString(this.bet.string)),
                this.game.active = !0,
                this.chonCuoc.active = !1,
                this.resetSpin(),
                this.onStop(),
                this.onGetHu()
            },
            onSelectBet: function() {
                this.game.active = !1,
                this.chonCuoc.active = !0,
                this.onGetAllHu(),
                this.onGetHu()
            },
            changerCoint: function() {
                this.red = !this.red,
                this.nodeRed.active = !this.nodeRed.active,
                this.nodeXu.active = !this.nodeXu.active,
                this.userData(cc.RedT.user),
                this.onGetHu()
            },
            onClickSpin: function() {
                cc.RedT.IS_SOUND && this.audioClick.play(),
                this.isSpeed = !1,
                this.onSpin()
            },
            onClickSpinSpeed: function() {
                cc.RedT.IS_SOUND && this.audioClick.play(),
                this.isSpeed = !0,
                this.isAuto && (this.isForceSpeed = !0),
                this.onSpin()
            },
            onAutoSpin: function() {
                cc.RedT.IS_SOUND && this.audioClick.play(),
                this.onGetSpin()
            },
            onClickAuto: function() {
                cc.RedT.audio.playClick(),
                this.onAuto()
            },
            onClickStop: function() {
                cc.RedT.audio.playClick(),
                this.onStop()
            },
            onSpin: function() {
                this.Line.data.length < 1 ? this.addNotice("Ch\u1ecdn \xedt nh\u1ea5t 1 d\xf2ng") : (this.setSpin(),
                this.isSpin || (this.node.stopAllActions(),
                void 0 !== this.eflineN && void 0 !== this.H_line_win && this.H_line_win.length && this.efOneLineWin(this.eflineN, !1),
                this.eflineO = this.eflineN = 0,
                this.isSpin = !0,
                this.onGetSpin()))
            },
            onAuto: function() {
                this.isAuto = !this.isAuto,
                this.buttonAuto.color = this.isAuto ? cc.Color.WHITE : cc.color(200, 200, 200),
                this.buttonStop.active = this.isSpin
            },
            onStop: function() {
                this.isAuto = this.buttonStop.active = !1,
                this.buttonAuto.active = !0,
                this.isForceSpeed = !1,
                this.buttonAuto.color = cc.color(200, 200, 200)
            },
            setSpin: function() {
                this.buttonLine.pauseSystemEvents(),
                this.buttonSpin.pauseSystemEvents(),
                this.buttonSpinSpeed.pauseSystemEvents(),
                this.buttonCoint.pauseSystemEvents()
            },
            resetSpin: function() {
                this.isAuto && this.onAuto(),
                this.isForceSpeed = !1,
                this.isSpeed = !1,
                this.isSpin = this.buttonStop.active = !1,
                this.buttonAuto.active = !0,
                this.buttonLine.resumeSystemEvents(),
                this.buttonSpin.resumeSystemEvents(),
                this.buttonSpinSpeed.resumeSystemEvents(),
                this.buttonCoint.resumeSystemEvents()
            },
            runReels: function(t) {
                var e = this;
                Promise.all(this.reels.map(function(i, n) {
                    t || e.isForceSpeed ? i.spin(n, .25) : i.spin(n, 1)
                })),
                e.isSpeed = !1
            },
            copy: function() {
                Promise.all(this.reels.map(function(t) {
                    t.icons[t.icons.length - 1].setIcon(t.icons[2].data),
                    t.icons[t.icons.length - 2].setIcon(t.icons[1].data),
                    t.icons[t.icons.length - 3].setIcon(t.icons[0].data)
                }))
            },
            random: function() {
                Promise.all(this.reels.map(function(t) {
                    Promise.all(t.icons.map(function(e, i) {
                        i > 2 && i < t.icons.length - 3 && e.random()
                    }))
                }))
            },
            onLineWin: function(t) {
                var e = this;
                Promise.all(this.H_line_win.map(function(i) {
                    Promise.all(e.Line.lines[i.line].map(function(i, n) {
                        e.efline.children[n].children[i].active = t
                    }));
                    var n = e.Line.mainLine[i.line - 1];
                    t ? (n.onhover(),
                    n.node.pauseSystemEvents()) : (n.offhover(),
                    n.node.resumeSystemEvents())
                }))
            },
            showLineWin: function(t) {
                this.onLineWin(t),
                t || this.isNoHu || this.isBigWin || this.isAuto || this.isFreeSpin || (this.eflineN = 0,
                this.efLineWin())
            },
            efLineWin: function(t) {
                if (this.H_line_win.length) {
                    this.node.stopAllActions();
                    void 0 === this.H_line_win[this.eflineN] && (this.eflineN = 0),
                    this.efOneLineWin(this.eflineN, !0);
                    var e = cc.callFunc(function() {
                        this.efOneLineWin(this.eflineN, !1),
                        this.eflineN += 1,
                        this.efLineWin()
                    }, this);
                    this.node.runAction(cc.sequence(cc.delayTime(1.5), e))
                }
            },
            efOneLineWin: function(t, e) {
                var i = this;
                t = this.H_line_win[this.eflineN].line,
                Promise.all(this.Line.lines[t].map(function(t, n) {
                    i.efline.children[n].children[t].active = e
                }));
                var n = this.Line.mainLine[t - 1];
                e ? (n.onhover(),
                n.node.pauseSystemEvents()) : (n.offhover(),
                n.node.resumeSystemEvents())
            },
            hieuUng: function() {
                if (this.isBigWin && !this.isNoHu)
                    this.BigWin.node.active = !0,
                    this.BigWin.play();
                else if (this.isNoHu)
                    this.NoHu.node.active = !0,
                    this.NoHu.play();
                else if (this.isBonus)
                    this.EF_Bonus.node.active = !0,
                    this.EF_Bonus.play(),
                    cc.RedT.audio.playEf("bonus");
                else if (this.isFree)
                    this.EF_Free.node.active = !0,
                    this.EF_Free.play();
                else if (this.H_win > 0) {
                    if (this.game.active) {
                        var t = new cc.Node;
                        t.addComponent(cc.Label),
                        (t = t.getComponent(cc.Label)).string = "+" + n.numberWithCommas(this.H_win),
                        t.font = this.fontThang,
                        t.lineHeight = 130,
                        t.fontSize = 25,
                        t.node.position = cc.v2(0, 21),
                        this.nodeNotice.addChild(t.node),
                        t.node.runAction(cc.sequence(cc.moveTo(1.2, cc.v2(0, 105)), cc.callFunc(function() {
                            this.speed = 0,
                            t.node.destroy(),
                            this.hieuUng(),
                            this.showLineWin(!1)
                        }, this)))
                    }
                    this.H_win = 0
                } else
                    this.isAuto || this.isFreeSpin ? this.timeOut = setTimeout(function() {
                        this.onAutoSpin(),
                        this.speed = 400
                    }
                    .bind(this), this.speed) : this.resetSpin()
            },
            onData: function(t) {
                void 0 !== t.user && (this.userData(t.user),
                cc.RedT.userData(t.user)),
                void 0 !== t.tamhung && this.TamHung(t.tamhung),
                void 0 !== t.mini && cc.RedT.MiniPanel.onData(t.mini),
                void 0 !== t.TopHu && cc.RedT.MiniPanel.TopHu.onData(t.TopHu),
                void 0 !== t.taixiu && cc.RedT.MiniPanel.TaiXiu.TX_Main.onData(t.taixiu)
            },
            userData: function(t) {
                this.red ? this.taikhoan.string = n.numberWithCommas(t.red) : this.taikhoan.string = n.numberWithCommas(t.xu)
            },
            TamHung: function(t) {
                var e = this;
                void 0 !== t.status && (1 === t.status ? (this.buttonStop.active = !!this.isAuto,
                this.buttonAuto.active = !this.buttonStop.active,
                Promise.all(t.cel.map(function(t, i) {
                    Promise.all(t.map(function(t, n) {
                        e.reels[i].icons[n].setIcon(t, !0)
                    }))
                })),
                this.runReels(this.isSpeed),
                this.H_line_win = t.line_win,
                this.H_win = t.win,
                this.H_free = t.free,
                this.isBonus = t.isBonus,
                this.isNoHu = t.isNoHu,
                this.isBigWin = t.isBigWin,
                this.isFree = t.isFree,
                this.isFreeSpin = !!t.free) : this.resetSpin()),
                void 0 !== t.bonus && this.gameBonus.onData(t.bonus),
                void 0 !== t.log && this.dialog.history.onData(t.log),
                void 0 !== t.top && this.dialog.top.onData(t.top),
                void 0 !== t.notice && this.addNotice(t.notice)
            },
            onGetSpin: function() {
                cc.RedT.send({
                    g: {
                        tamhung: {
                            spin: {
                                cuoc: n.getOnlyNumberInString(this.bet.string),
                                red: this.red,
                                line: this.Line.data
                            }
                        }
                    }
                })
            },
            addNotice: function(t) {
                var e = cc.instantiate(this.prefabNotice);
                e.getComponent("mini_warning").text.string = t,
                this.nodeNotice.addChild(e)
            },
            backGame: function() {
                this.loading.active = !0,
                void 0 !== this.timeOut && clearTimeout(this.timeOut),
                cc.director.loadScene("MainGame")
            },
            signOut: function() {
                cc.director.loadScene("MainGame", function() {
                    cc.RedT.inGame.signOut()
                })
            },
            onGetHu: function() {
                var t = this;
                if (void 0 !== cc.RedT.setting.topHu.data) {
                    var e = this
                      , i = n.getOnlyNumberInString(e.bet.string);
                    Promise.all(cc.RedT.setting.topHu.data.tamhung.filter(function(t) {
                        return t.type == i && t.red == e.red
                    })).then(function(e) {
                        var i = n.getOnlyNumberInString(t.hu.string)
                          , o = e[0].bet;
                        i - o != 0 && n.numberTo(t.hu, i, o, 2e3, !0)
                    })
                }
            },
            onGetAllHu: function() {
                var t = this;
                if (void 0 !== cc.RedT.setting.topHu.data) {
                    n.getOnlyNumberInString(this.bet.string);
                    Promise.all(cc.RedT.setting.topHu.data.tamhung.filter(function(t) {
                        return 1 == t.red
                    })).then(function(e) {
                        var i = e.filter(function(t) {
                            return 100 == t.type
                        })
                          , o = e.filter(function(t) {
                            return 1e3 == t.type
                        })
                          , c = e.filter(function(t) {
                            return 1e4 == t.type
                        })
                          , s = n.getOnlyNumberInString(t.hu100.string)
                          , a = n.getOnlyNumberInString(t.hu1000.string)
                          , h = n.getOnlyNumberInString(t.hu10000.string);
                        s - i[0].bet != 0 && n.numberTo(t.hu100, n.getOnlyNumberInString(t.hu100.string), i[0].bet, 4900, !0),
                        a - o[0].bet != 0 && n.numberTo(t.hu1000, n.getOnlyNumberInString(t.hu1000.string), o[0].bet, 4900, !0),
                        h - c[0].bet != 0 && n.numberTo(t.hu10000, n.getOnlyNumberInString(t.hu10000.string), c[0].bet, 4900, !0)
                    })
                }
            },
            BangThuongToggle: function() {
                cc.RedT.audio.playClick(),
                this.bangThuong.active = !this.bangThuong.active
            },
            playMusic: function() {
                this.audioBG.play()
            },
            pauseMusic: function() {
                this.audioBG.pause()
            }
        }),
        cc._RF.pop()
    }
    , {
        Helper: "Helper",
        Notice: "Notice",
        TamHung_dialog: "TamHung_dialog",
        TamHung_lines: "TamHung_lines",
        TamHung_playBonus: "TamHung_playBonus",
        TamHung_reel: "TamHung_reel"
    }],
    TheCao_item: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "6bcb3yYhadCDJYjR6a7bVNL", "TheCao_item"),
        cc.Class({
            extends: cc.Component,
            properties: {
                NhaMang: {
                    default: null,
                    type: cc.Label
                },
                MenhGia: {
                    default: null,
                    type: cc.Label
                },
                SoThe: {
                    default: null,
                    type: cc.Label
                },
                Seri: {
                    default: null,
                    type: cc.Label
                },
                HetHan: {
                    default: null,
                    type: cc.Label
                }
            }
        }),
        cc._RF.pop()
    }
    , {}],
    TheCao: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "676e1K7f8tL+pOgcGRRKm5C", "TheCao");
        var n = t("Helper");
        cc.Class({
            extends: cc.Component,
            properties: {},
            init: function() {
                var t = this;
                Promise.all(this.node.children.map(function(t) {
                    return t.getComponent("TheCao_item")
                })).then(function(e) {
                    t.TheCao = e
                })
            },
            onEnable: function() {
                this.node.runAction(cc.RedT.inGame.dialog.actionShow)
            },
            onDisable: function() {
                cc.RedT.inGame.dialog.resetSizeDialog(this.node)
            },
            onData: function(t) {
                this.setData(t),
                cc.RedT.inGame.loading.active = !1,
                cc.RedT.inGame.dialog.objShow && (cc.RedT.inGame.dialog.objShow.active = !1,
                this.node.previous = cc.RedT.inGame.dialog.objShow),
                this.node.active = cc.RedT.inGame.dialog.node.active = !0,
                cc.RedT.inGame.dialog.objShow = this.node
            },
            getData: function(t) {
                cc.RedT.inGame.loading.active = !0,
                cc.RedT.send({
                    user: {
                        history: {
                            the_cao: t
                        }
                    }
                })
            },
            setData: function(t) {
                Promise.all(this.TheCao.map(function(e, i) {
                    var o = t[i];
                    void 0 !== o ? (e.node.active = !0,
                    e.NhaMang.string = o.nhaMang,
                    e.MenhGia.string = n.numberWithCommas(o.menhGia),
                    e.SoThe.string = o.maThe,
                    e.Seri.string = o.seri,
                    e.HetHan.string = o.time) : e.node.active = !1
                }))
            }
        }),
        cc._RF.pop()
    }
    , {
        Helper: "Helper"
    }],
    ThongBaoNoHu: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "2032a+ToBpAt7K48nuzmY5R", "ThongBaoNoHu");
        t("ThongBaoNoHu");
        cc.Class({
            extends: cc.Component,
            properties: {
                animation: cc.Animation,
                title: cc.Label,
                users: cc.Label,
                bet: cc.Label
            },
            init: function(t) {
                this.RedT = t
            },
            onLoad: function() {
                this.node.y = -133,
                this.node.runAction(cc.sequence(cc.moveTo(2, cc.v2(0, 77)), cc.callFunc(function() {
                    this.animation.play(),
                    cc.RedT.audio.playNoticeJackP()
                }, this), cc.delayTime(7), cc.callFunc(function() {
                    this.RedT.pushNotice(),
                    this.node.destroy()
                }, this)))
            }
        }),
        cc._RF.pop()
    }
    , {
        ThongBaoNoHu: "ThongBaoNoHu"
    }],
    TieuRed: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "00244bdHdZHHoauw7/tgQlF", "TieuRed"),
        cc.Class({
            extends: cc.Component,
            properties: {
                header: {
                    default: null,
                    type: cc.Node
                },
                MuaXu: {
                    default: null,
                    type: cc.Node
                },
                MuaTheCao: {
                    default: null,
                    type: cc.Node
                }
            },
            init: function() {
                var t = this;
                this.MuaXu = this.MuaXu.getComponent("shopMuaXu"),
                this.MuaTheCao = this.MuaTheCao.getComponent("shopMuaTheCao"),
                this.MuaTheCao.init(),
                this.body = [this.MuaXu, this.MuaTheCao],
                Promise.all(this.header.children.map(function(t) {
                    return t.getComponent("itemContentMenu")
                })).then(function(e) {
                    t.header = e
                })
            },
            onSelectHead: function(t, e) {
                Promise.all(this.header.map(function(t) {
                    t.node.name == e ? t.select() : t.unselect()
                })),
                Promise.all(this.body.map(function(t) {
                    t.node.name == e ? t.node.active = !0 : t.node.active = !1
                }))
            }
        }),
        cc._RF.pop()
    }
    , {}],
    VQRed_dialog: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "bbbb3PXVVZETqpYijqFqO6r", "VQRed_dialog");
        var n = t("VQRed_history")
          , o = t("VQRed_top")
          , c = t("VQRed_setting");
        cc.Class({
            extends: cc.Component,
            properties: {
                history: n,
                top: o,
                setting: c
            },
            init: function() {
                this.actionShow = cc.spawn(cc.scaleTo(.5, 1).easing(cc.easeBackOut(2.5)), cc.fadeTo(.5, 255)),
                this.objShow = null,
                this.objTmp = null
            },
            onClickBack: function() {
                cc.RedT.audio.playUnClick(),
                this.onBack()
            },
            onBack: function() {
                null != this.objShow ? void 0 == this.objShow.previous || null == this.objShow.previous ? (this.objShow.active = !1,
                this.node.active = !1,
                this.objShow = null) : (this.objTmp = this.objShow,
                this.objShow = this.objShow.previous,
                this.objTmp.previous = null,
                this.objTmp.active = !1,
                this.objShow.active = !0,
                this.objTmp = null) : this.node.active = !1
            },
            onClosePrevious: function(t) {
                void 0 !== t.previous && null !== t.previous && (this.onClosePrevious(t.previous),
                delete t.previous),
                t.active = !1
            },
            onCloseDialog: function() {
                null != this.objShow ? void 0 == this.objShow.previous || null == this.objShow.previous ? (this.objShow.active = this.node.active = !1,
                this.objShow = null) : (this.onClosePrevious(this.objShow.previous),
                this.objShow.active = this.node.active = !1,
                delete this.objShow.previous,
                this.objShow = null) : this.node.active = !1
            },
            resetSizeDialog: function(t) {
                t.stopAllActions(),
                t.scale = .5,
                t.opacity = 0
            },
            showHistory: function() {
                this.objShow.active = !1,
                this.history.node.previous = this.objShow,
                this.node.active = this.history.node.active = !0,
                this.objShow = this.history.node
            },
            showTop: function() {
                this.node.active = this.top.node.active = !0,
                this.objShow = this.top.node
            },
            showSetting: function() {
                this.node.active = this.setting.node.active = !0,
                this.objShow = this.setting.node
            }
        }),
        cc._RF.pop()
    }
    , {
        VQRed_history: "VQRed_history",
        VQRed_setting: "VQRed_setting",
        VQRed_top: "VQRed_top"
    }],
    VQRed_history_item: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "95d5aIW7xZHfKL9yYH2NHME", "VQRed_history_item"),
        cc.Class({
            extends: cc.Component,
            properties: {
                time: cc.Label,
                phien: cc.Label,
                cuoc: cc.Label,
                line: cc.Label,
                win: cc.Label
            }
        }),
        cc._RF.pop()
    }
    , {}],
    VQRed_history: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "66e9cqNtPFCw6Q48VfYKZ/M", "VQRed_history");
        var n = t("Helper");
        cc.Class({
            extends: cc.Component,
            properties: {
                page: cc.Prefab,
                content: cc.Node,
                cointRed: cc.Node,
                cointXu: cc.Node,
                red: !0
            },
            onLoad: function() {
                var t = this
                  , e = cc.instantiate(this.page);
                e.y = -315,
                this.node.addChild(e),
                this.page = e.getComponent("Pagination"),
                Promise.all(this.content.children.map(function(t) {
                    return t.getComponent("VQRed_history_item")
                })).then(function(e) {
                    t.content = e
                }),
                this.page.init(this)
            },
            onEnable: function() {
                this.get_data()
            },
            onDisable: function() {},
            get_data: function() {
                var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
                cc.RedT.send({
                    g: {
                        vq_red: {
                            log: {
                                red: this.red,
                                page: t
                            }
                        }
                    }
                })
            },
            changerCoint: function() {
                this.red = !this.red,
                this.cointRed.active = !this.cointRed.active,
                this.cointXu.active = !this.cointXu.active,
                this.get_data()
            },
            onData: function(t) {
                this.page.onSet(t.page, t.kmess, t.total),
                Promise.all(this.content.map(function(e, i) {
                    var o = t.data[i];
                    void 0 !== o ? (e.node.active = !0,
                    e.time.string = n.getStringDateByTime(o.time),
                    e.phien.string = o.id,
                    e.cuoc.string = n.numberWithCommas(o.bet),
                    e.line.string = o.kq + " D\xf2ng",
                    e.win.string = n.numberWithCommas(o.win)) : e.node.active = !1
                }))
            }
        }),
        cc._RF.pop()
    }
    , {
        Helper: "Helper"
    }],
    VQRed_main_line: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "3a5fblcwjpEZ7XEnO1IJ3kk", "VQRed_main_line"),
        cc.Class({
            extends: cc.Component,
            init: function(t) {
                return this.RedT = t,
                this
            },
            onEnable: function() {
                this.node.on(cc.Node.EventType.MOUSE_ENTER, this.onhover, this),
                this.node.on(cc.Node.EventType.MOUSE_LEAVE, this.offhover, this)
            },
            onDisable: function() {
                this.node.off(cc.Node.EventType.MOUSE_ENTER, this.onhover, this),
                this.node.off(cc.Node.EventType.MOUSE_LEAVE, this.offhover, this)
            },
            onhover: function() {
                this.node.children[1].active = !0,
                this.defColor = this.node.children[0].children[1].color,
                this.node.children[0].children[0].active = !0,
                this.node.children[0].children[1].color = this.node.color.fromHEX(this.RedT.onColor)
            },
            offhover: function() {
                this.node.children[1].active = !1,
                this.node.children[0].children[0].active = !1,
                this.node.children[0].children[1].color = this.defColor
            },
            onEf: function() {
                this.onhover(),
                this.node.pauseSystemEvents()
            },
            offEf: function() {
                this.offhover(),
                this.node.resumeSystemEvents()
            }
        }),
        cc._RF.pop()
    }
    , {}],
    VQRed_setting: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "3d99bnmP4tPiIMEZDUmt8Ls", "VQRed_setting");
        var n = t("CheckOut");
        cc.Class({
            extends: cc.Component,
            properties: {
                NhacNen: n,
                NhacGame: n
            },
            onLoad: function() {
                cc.RedT.isSoundBackground() || this.NhacNen.OnChangerClick(),
                cc.RedT.isSoundGame() || this.NhacGame.OnChangerClick()
            },
            onEnable: function() {
                this.node.runAction(cc.RedT.inGame.dialog.actionShow)
            },
            onDisable: function() {
                cc.RedT.inGame.dialog.resetSizeDialog(this.node)
            },
            OnChangerNhacNen: function() {
                cc.RedT.setSoundBackground(this.NhacNen.isChecked),
                this.NhacNen.isChecked ? cc.RedT.inGame.playMusic() : cc.RedT.inGame.pauseMusic()
            },
            OnChangerNhacGame: function() {
                cc.RedT.setSoundGame(this.NhacGame.isChecked),
                this.NhacGame.isChecked ? cc.RedT.IS_SOUND = !0 : cc.RedT.IS_SOUND = !1
            }
        }),
        cc._RF.pop()
    }
    , {
        CheckOut: "CheckOut"
    }],
    VQRed_top: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "f06e8UHmbpN76XdRUrDkJvM", "VQRed_top");
        var n = t("Helper");
        cc.Class({
            extends: cc.Component,
            properties: {
                item: cc.Prefab,
                content: cc.Node,
                cointRed: cc.Node,
                cointXu: cc.Node,
                red: !0
            },
            onEnable: function() {
                this.get_data()
            },
            get_data: function() {
                arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                cc.RedT.send({
                    g: {
                        vq_red: {
                            top: this.red
                        }
                    }
                })
            },
            changerCoint: function() {
                this.red = !this.red,
                this.cointRed.active = !this.cointRed.active,
                this.cointXu.active = !this.cointXu.active,
                this.get_data()
            },
            onData: function(t) {
                this.content.removeAllChildren();
                var e = this;
                Promise.all(t.map(function(t, i) {
                    var o = cc.instantiate(e.item)
                      , c = o.getComponent("VQRed_history_item");
                    c.time.string = n.getStringDateByTime(t.time),
                    c.phien.string = t.name,
                    c.cuoc.string = n.numberWithCommas(t.bet),
                    c.line.string = n.numberWithCommas(t.win),
                    c.win.string = 2 == t.type ? "N\u1ed5 H\u0169" : "Th\u1eafng l\u1edbn",
                    o.children[0].active = !(1 & i),
                    e.content.addChild(o)
                }))
            }
        }),
        cc._RF.pop()
    }
    , {
        Helper: "Helper"
    }],
    VuongQuocRed_bigWin: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "ff622y7T/JKaZl38DVd0WTJ", "VuongQuocRed_bigWin"),
        cc.Class({
            extends: cc.Component,
            properties: {},
            start: function() {}
        }),
        cc._RF.pop()
    }
    , {}],
    VuongQuocRed_items: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "aab4d3N+XxIp75z3i5xXpS8", "VuongQuocRed_items"),
        cc.Class({
            extends: cc.Component,
            properties: {
                icon: {
                    default: null,
                    type: cc.Sprite
                }
            },
            init: function(t) {
                this.RedT = t
            },
            stop: function() {
                Promise.all(this.node.children.map(function(t) {
                    var e = t.getComponents(cc.Animation);
                    Promise.all(e.map(function(e) {
                        t.removeComponent(e)
                    }))
                }))
            },
            random: function() {
                var t = ~~(7 * Math.random());
                return this.setIcon(t),
                t
            },
            setIcon: function(t) {
                var e = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                4 == t ? (this.node.children[1].active = !0,
                this.node.children[0].active = this.node.children[2].active = !1) : 6 == t ? (this.node.children[2].active = !0,
                this.node.children[0].active = this.node.children[1].active = !1) : (this.node.children[0].active = !0,
                this.node.children[1].active = this.node.children[2].active = !1,
                this.icon.spriteFrame = 5 == t ? this.RedT.icons[t - 1] : this.RedT.icons[t]),
                e && (this.data = t)
            }
        }),
        cc._RF.pop()
    }
    , {}],
    VuongQuocRed_line: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "70127RbBKFG06+Pa5WThYLM", "VuongQuocRed_line");
        var n = t("Helper");
        cc.Class({
            extends: cc.Component,
            properties: {
                nodeEfLine: cc.Node,
                nodeLine: cc.Node,
                mainLine: cc.Node
            },
            init: function(t) {
                var e = this;
                this.lines = {
                    1: [1, 1, 1, 1, 1],
                    2: [0, 0, 0, 0, 0],
                    3: [2, 2, 2, 2, 2],
                    4: [1, 1, 0, 1, 1],
                    5: [1, 1, 2, 1, 1],
                    6: [0, 0, 1, 0, 0],
                    7: [2, 2, 1, 2, 2],
                    8: [0, 2, 0, 2, 0],
                    9: [2, 0, 2, 0, 2],
                    10: [1, 0, 2, 0, 1],
                    11: [2, 1, 0, 1, 2],
                    12: [0, 1, 2, 1, 0],
                    13: [1, 2, 1, 0, 1],
                    14: [1, 0, 1, 2, 1],
                    15: [2, 1, 1, 1, 2],
                    16: [0, 1, 1, 1, 0],
                    17: [1, 2, 2, 2, 1],
                    18: [1, 0, 0, 0, 1],
                    19: [2, 2, 1, 0, 0],
                    20: [0, 0, 1, 2, 2]
                },
                this.RedT = t;
                var i = this;
                Promise.all(this.mainLine.children.map(function(t) {
                    return t.getComponent("VQRed_main_line").init(i.RedT)
                })).then(function(t) {
                    e.mainLine = t
                }),
                this.selectAll(null, "1")
            },
            onOpen: function() {
                cc.RedT.audio.playClick(),
                this.node.active = !0
            },
            onClose: function() {
                cc.RedT.audio.playUnClick(),
                this.node.active && this.data.length < 1 ? this.RedT.addNotice("Ch\u1ecdn \xedt nh\u1ea5t 1 d\xf2ng") : this.node.active = !1
            },
            select: function(t) {
                var e = t.target;
                e.children[0].active ? (e.children[0].active = !1,
                e.children[1].active = !0) : (e.children[0].active = !0,
                e.children[1].active = !1),
                this.check()
            },
            check: function() {
                var t = this;
                Promise.all(this.nodeLine.children.map(function(t, e) {
                    return t.children[0].active ? e + 1 : void 0
                })).then(function(e) {
                    Promise.all(e.filter(function(t) {
                        return void 0 !== t
                    })).then(function(e) {
                        t.data = e,
                        t.RedT.labelLine.string = e.length,
                        t.RedT.tong.string = n.numberWithCommas(e.length * n.getOnlyNumberInString(t.RedT.bet.string))
                    })
                })
            },
            selectChan: function() {
                var t = this;
                Promise.all(this.nodeLine.children.map(function(t, e) {
                    var i = e + 1;
                    if (!(i % 2))
                        return t.children[0].active = !1,
                        t.children[1].active = !0,
                        i;
                    t.children[0].active = !0,
                    t.children[1].active = !1
                })).then(function(e) {
                    Promise.all(e.filter(function(t) {
                        return void 0 !== t
                    })).then(function(e) {
                        t.data = e,
                        t.RedT.labelLine.string = e.length,
                        t.RedT.tong.string = n.numberWithCommas(e.length * n.getOnlyNumberInString(t.RedT.bet.string))
                    })
                })
            },
            selectLe: function() {
                var t = this;
                Promise.all(this.nodeLine.children.map(function(t, e) {
                    var i = e + 1;
                    if (i % 2)
                        return t.children[0].active = !1,
                        t.children[1].active = !0,
                        i;
                    t.children[0].active = !0,
                    t.children[1].active = !1
                })).then(function(e) {
                    Promise.all(e.filter(function(t) {
                        return void 0 !== t
                    })).then(function(e) {
                        t.data = e,
                        t.RedT.labelLine.string = e.length,
                        t.RedT.tong.string = n.numberWithCommas(e.length * n.getOnlyNumberInString(t.RedT.bet.string))
                    })
                })
            },
            selectAll: function(t, e) {
                var i = this;
                Promise.all(this.nodeLine.children.map(function(t, i) {
                    var n = "1" == e;
                    return t.children[0].active = n,
                    t.children[1].active = !n,
                    n ? i + 1 : void 0
                })).then(function(t) {
                    Promise.all(t.filter(function(t, e) {
                        return void 0 !== t
                    })).then(function(t) {
                        i.data = t,
                        i.RedT.labelLine.string = t.length,
                        i.RedT.tong.string = n.numberWithCommas(t.length * n.getOnlyNumberInString(i.RedT.bet.string))
                    })
                })
            }
        }),
        cc._RF.pop()
    }
    , {
        Helper: "Helper"
    }],
    VuongQuocRed_playBonus: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "f4a82MExGBOZIu6dvi480mF", "VuongQuocRed_playBonus");
        var n = t("Helper");
        cc.Class({
            extends: cc.Component,
            properties: {
                numberBonus: cc.Label,
                listBox: cc.Node,
                notice: cc.Node,
                numberWin: cc.Label
            },
            init: function(t) {
                this.RedT = t
            },
            onPlay: function() {
                this.reset(),
                this.node.active = !0,
                this.numberBonus.string = 10
            },
            onClickBox: function(t, e) {
                this.numberBonus.string && (cc.RedT.audio.playClick(),
                this.onSend(e))
            },
            closeNotice: function() {
                this.notice.active = this.node.active = !1,
                this.RedT.hieuUng()
            },
            onData: function(t) {
                if (void 0 !== t.box) {
                    var e = this.listBox.children[t.box];
                    e.children[0].active = !1,
                    e.children[1].active = e.children[2].active = !0,
                    e.children[2].getComponent(cc.Label).string = n.numberWithCommas(t.bet),
                    this.numberBonus.string = t.bonus
                }
                void 0 !== t.win && (this.notice.active = !0,
                this.numberWin.string = n.numberWithCommas(t.win),
                this.RedT.vuathang.string = n.numberWithCommas(1 * n.getOnlyNumberInString(this.RedT.vuathang.string) + t.win))
            },
            onSend: function(t) {
                cc.RedT.send({
                    g: {
                        vq_red: {
                            bonus: {
                                box: t
                            }
                        }
                    }
                })
            },
            reset: function() {
                Promise.all(this.listBox.children.map(function(t) {
                    t.children[0].active = !0,
                    t.children[1].active = t.children[2].active = !1
                }))
            }
        }),
        cc._RF.pop()
    }
    , {
        Helper: "Helper"
    }],
    VuongQuocRed_reel: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "d81dcoZgsNLupexKbEe58JH", "VuongQuocRed_reel"),
        cc.Class({
            extends: cc.Component,
            init: function(t) {
                var e = this;
                this.RedT = t,
                this.icons = [];
                var i = this
                  , n = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
                Promise.all(n.map(function(t, e) {
                    var o = cc.instantiate(i.RedT.iconPrefab);
                    return i.node.addChild(o),
                    (o = o.getComponent("VuongQuocRed_items")).init(i.RedT),
                    e > 2 && e < n.length - 3 && (o.stop(),
                    o.random()),
                    o
                })).then(function(t) {
                    e.icons = t,
                    e.icons[e.icons.length - 1].setIcon(e.icons[4].random()),
                    e.icons[e.icons.length - 2].setIcon(e.icons[3].random()),
                    e.icons[e.icons.length - 3].setIcon(e.icons[2].random()),
                    e.icons[e.icons.length - 4].setIcon(e.icons[1].random()),
                    e.icons[e.icons.length - 5].setIcon(e.icons[0].random())
                })
            },
            spin: function(t) {
                this.node.stopAllActions();
                var e = cc.moveTo(1, cc.v2(this.node.x, -(this.node.height - 418))).easing(cc.easeInOut(3))
                  , i = cc.callFunc(function() {
                    0 === t && this.RedT.copy(),
                    this.node.y = 0
                }, this);
                if (4 === t) {
                    var n = cc.callFunc(function() {
                        this.RedT.EF_vuathang(),
                        this.node.y = 0,
                        this.RedT.random(),
                        this.RedT.hieuUng()
                    }, this);
                    this.node.runAction(cc.sequence(cc.delayTime(.1 * t), e, n))
                } else
                    this.node.runAction(cc.sequence(cc.delayTime(.1 * t), e, i))
            },
            stop: function() {
                this.node.stopAllActions(),
                this.RedT.copy(),
                this.node.y = 0
            }
        }),
        cc._RF.pop()
    }
    , {}],
    VuongQuocRed: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "23064kjFttJ5pk+vT43QFXz", "VuongQuocRed");
        var n = t("Helper")
          , o = t("VuongQuocRed_reel")
          , c = t("VuongQuocRed_line")
          , s = t("VuongQuocRed_playBonus")
          , a = t("Notice")
          , h = t("VQRed_dialog");
        cc.Class({
            extends: cc.Component,
            properties: {
                gameBonus: s,
                audioBG: cc.AudioSource,
                audioClick: cc.AudioSource,
                redhat: {
                    default: null,
                    type: cc.Node
                },
                reels: {
                    default: [],
                    type: o
                },
                icons: {
                    default: [],
                    type: cc.SpriteFrame
                },
                betString: {
                    default: [],
                    type: cc.String
                },
                iconPrefab: {
                    default: null,
                    type: cc.Prefab
                },
                BigWin: cc.Animation,
                BigWin_Label: cc.Label,
                NoHu: cc.Animation,
                NoHu_Label: cc.Label,
                EF_Bonus: cc.Animation,
                EF_Free: cc.Animation,
                buttonCoint: cc.Node,
                buttonLine: cc.Node,
                buttonSpin: cc.Node,
                buttonFree: cc.Node,
                freeLabel: cc.Label,
                buttonAuto: cc.Node,
                buttonStop: cc.Node,
                nodeChangerBetL: cc.Node,
                nodeChangerBetR: cc.Node,
                nodeRed: {
                    default: null,
                    type: cc.Node
                },
                nodeXu: {
                    default: null,
                    type: cc.Node
                },
                bet: {
                    default: null,
                    type: cc.Label
                },
                betL: {
                    default: null,
                    type: cc.Node
                },
                betR: {
                    default: null,
                    type: cc.Node
                },
                nodeNotice: {
                    default: null,
                    type: cc.Node
                },
                prefabNotice: {
                    default: null,
                    type: cc.Prefab
                },
                MiniPanel: cc.Prefab,
                loading: {
                    default: null,
                    type: cc.Node
                },
                notice: a,
                dialog: h,
                Line: c,
                hu: cc.Label,
                taikhoan: cc.Label,
                tong: cc.Label,
                vuathang: cc.Label,
                labelLine: cc.Label,
                bangThuong: cc.Node,
                efline: cc.Node,
                onColor: "",
                offColor: "",
                isAuto: !1,
                isSpin: !1,
                isFreeSpin: !1,
                red: !0,
                betSelect: 0
            },
            onLoad: function() {
                cc.RedT.inGame = this;
                var t = cc.instantiate(this.MiniPanel);
                cc.RedT.MiniPanel = t.getComponent("MiniPanel"),
                this.redhat.insertChild(t),
                this.BigWin.on("finished", this.BigWinFinish, this),
                this.BigWin.on("play", this.BigWinPlay, this),
                this.NoHu.on("finished", this.NoHuFinish, this),
                this.NoHu.on("play", this.NoHuPlay, this),
                this.EF_Bonus.on("finished", this.EF_BonusFinish, this),
                this.EF_Free.on("finished", this.EF_FreeFinish, this);
                var e = this;
                this.gameBonus.init(this),
                this.Line.init(this),
                this.dialog.init(),
                Promise.all(this.reels.map(function(t) {
                    t.init(e)
                })),
                cc.RedT.send({
                    scene: "vq_red"
                }),
                this.taikhoan.string = n.numberWithCommas(cc.RedT.user.red),
                this.speed = 400,
                cc.RedT.isSoundBackground() && (cc.RedT.setSoundBackground(!0),
                this.playMusic())
            },
            BigWinPlay: function() {
                var t = cc.callFunc(function() {
                    cc.RedT.audio.playEf("megaWin"),
                    n.numberTo(this.BigWin_Label, 0, this.H_win, 2e3, !0)
                }, this);
                this.BigWin.node.runAction(cc.sequence(cc.delayTime(.3), t))
            },
            BigWinFinish: function() {
                this.isBigWin = !1,
                this.BigWin.node.active = !1,
                this.BigWin_Label.string = "",
                this.showLineWin(!1),
                this.hieuUng()
            },
            NoHuPlay: function() {
                var t = cc.callFunc(function() {
                    cc.RedT.audio.playEf("jackpot"),
                    n.numberTo(this.NoHu_Label, 0, this.H_win, 2e3, !0)
                }, this);
                this.NoHu.node.runAction(cc.sequence(cc.delayTime(.3), t))
            },
            NoHuFinish: function() {
                this.isNoHu = !1,
                this.NoHu.node.active = !1,
                this.NoHu_Label.string = "",
                this.isAuto && this.onAuto(),
                this.showLineWin(!1),
                this.hieuUng()
            },
            EF_BonusFinish: function() {
                this.isBonus = !1,
                this.EF_Bonus.node.active = !1,
                this.gameBonus.onPlay(),
                this.showLineWin(!1)
            },
            EF_FreeFinish: function() {
                this.isFree = !1,
                this.EF_Free.node.active = !1,
                this.showLineWin(!1),
                this.hieuUng()
            },
            EF_vuathang: function() {
                this.showLineWin(!0),
                this.vuathang.string = n.numberWithCommas(this.H_win),
                this.buttonFree.active = !!this.H_free,
                this.buttonSpin.active = !this.H_free,
                this.freeLabel.string = this.H_free
            },
            onChangerBetR: function() {
                cc.RedT.audio.playClick(),
                this.betSelect++,
                this.betSelect > 2 && (this.betSelect = 0),
                this.bet.string = this.betString[this.betSelect],
                this.tong.string = n.numberWithCommas(this.Line.data.length * n.getOnlyNumberInString(this.bet.string)),
                this.onGetHu()
            },
            onChangerBetL: function() {
                cc.RedT.audio.playClick(),
                this.betSelect--,
                this.betSelect < 0 && (this.betSelect = 2),
                this.bet.string = this.betString[this.betSelect],
                this.tong.string = n.numberWithCommas(this.Line.data.length * n.getOnlyNumberInString(this.bet.string)),
                this.onGetHu()
            },
            changerCoint: function() {
                this.red = !this.red,
                this.nodeRed.active = !this.nodeRed.active,
                this.nodeXu.active = !this.nodeXu.active,
                this.userData(cc.RedT.user),
                this.onGetHu()
            },
            onClickSpin: function() {
                cc.RedT.IS_SOUND && this.audioClick.play(),
                this.onSpin()
            },
            onAutoSpin: function() {
                cc.RedT.IS_SOUND && this.audioClick.play(),
                this.onGetSpin()
            },
            onClickAuto: function() {
                cc.RedT.audio.playClick(),
                this.onAuto()
            },
            onClickStop: function() {
                cc.RedT.audio.playClick(),
                this.onStop()
            },
            onSpin: function() {
                this.Line.data.length < 1 ? this.addNotice("Ch\u1ecdn \xedt nh\u1ea5t 1 d\xf2ng") : (this.setSpin(),
                this.isSpin || (this.node.stopAllActions(),
                void 0 !== this.eflineN && void 0 !== this.H_line_win && this.H_line_win.length && this.efOneLineWin(this.eflineN, !1),
                this.eflineO = this.eflineN = 0,
                this.isSpin = !0,
                this.onGetSpin()))
            },
            onAuto: function() {
                this.isAuto = !this.isAuto,
                this.buttonAuto.color = this.isAuto ? cc.Color.WHITE : cc.color(200, 200, 200),
                this.buttonStop.active = this.isSpin
            },
            onStop: function() {
                this.isAuto = this.buttonStop.active = !1,
                this.buttonAuto.active = !0,
                this.buttonAuto.color = cc.color(200, 200, 200)
            },
            setSpin: function() {
                this.buttonLine.pauseSystemEvents(),
                this.buttonSpin.pauseSystemEvents(),
                this.buttonCoint.pauseSystemEvents(),
                this.nodeChangerBetL.pauseSystemEvents(),
                this.nodeChangerBetR.pauseSystemEvents()
            },
            resetSpin: function() {
                this.isAuto && this.onAuto(),
                this.isSpin = this.buttonStop.active = !1,
                this.buttonAuto.active = !0,
                this.buttonLine.resumeSystemEvents(),
                this.buttonSpin.resumeSystemEvents(),
                this.buttonCoint.resumeSystemEvents(),
                this.nodeChangerBetL.resumeSystemEvents(),
                this.nodeChangerBetR.resumeSystemEvents()
            },
            runReels: function() {
                Promise.all(this.reels.map(function(t, e) {
                    t.spin(e)
                }))
            },
            copy: function() {
                Promise.all(this.reels.map(function(t) {
                    t.icons[t.icons.length - 1].setIcon(t.icons[2].data),
                    t.icons[t.icons.length - 2].setIcon(t.icons[1].data),
                    t.icons[t.icons.length - 3].setIcon(t.icons[0].data)
                }))
            },
            random: function() {
                Promise.all(this.reels.map(function(t) {
                    Promise.all(t.icons.map(function(e, i) {
                        i > 2 && i < t.icons.length - 3 && e.random()
                    }))
                }))
            },
            onLineWin: function(t) {
                var e = this;
                Promise.all(this.H_line_win.map(function(i) {
                    Promise.all(e.Line.lines[i.line].map(function(i, n) {
                        e.efline.children[n].children[i].active = t
                    }));
                    var n = e.Line.mainLine[i.line - 1];
                    t ? (n.onhover(),
                    n.node.pauseSystemEvents()) : (n.offhover(),
                    n.node.resumeSystemEvents())
                }))
            },
            showLineWin: function(t) {
                this.onLineWin(t),
                t || this.isNoHu || this.isBigWin || this.isAuto || this.isFreeSpin || (this.eflineN = 0,
                this.efLineWin())
            },
            efLineWin: function(t) {
                if (this.H_line_win.length) {
                    this.node.stopAllActions();
                    void 0 === this.H_line_win[this.eflineN] && (this.eflineN = 0),
                    this.efOneLineWin(this.eflineN, !0);
                    var e = cc.callFunc(function() {
                        this.efOneLineWin(this.eflineN, !1),
                        this.eflineN += 1,
                        this.efLineWin()
                    }, this);
                    this.node.runAction(cc.sequence(cc.delayTime(1.5), e))
                }
            },
            efOneLineWin: function(t, e) {
                var i = this;
                t = this.H_line_win[this.eflineN].line,
                Promise.all(this.Line.lines[t].map(function(t, n) {
                    i.efline.children[n].children[t].active = e
                }));
                var n = this.Line.mainLine[t - 1];
                e ? (n.onhover(),
                n.node.pauseSystemEvents()) : (n.offhover(),
                n.node.resumeSystemEvents())
            },
            hieuUng: function() {
                if (this.isBigWin && !this.isNoHu)
                    this.BigWin.node.active = !0,
                    this.BigWin.play();
                else if (this.isNoHu)
                    this.NoHu.node.active = !0,
                    this.NoHu.play();
                else if (this.isBonus)
                    this.EF_Bonus.node.active = !0,
                    this.EF_Bonus.play(),
                    cc.RedT.audio.playEf("bonus");
                else if (this.isFree)
                    this.EF_Free.node.active = !0,
                    this.EF_Free.play();
                else if (this.H_win > 0) {
                    var t = new cc.Node;
                    t.addComponent(cc.Label),
                    (t = t.getComponent(cc.Label)).string = "+" + n.numberWithCommas(this.H_win),
                    t.font = cc.RedT.util.fontCong,
                    t.lineHeight = 130,
                    t.fontSize = 25,
                    t.node.position = cc.v2(0, 21),
                    this.nodeNotice.addChild(t.node),
                    t.node.runAction(cc.sequence(cc.moveTo(1.2, cc.v2(0, 105)), cc.callFunc(function() {
                        this.speed = 0,
                        t.node.destroy(),
                        this.hieuUng(),
                        this.showLineWin(!1)
                    }, this))),
                    this.H_win = 0
                } else
                    this.isAuto || this.isFreeSpin ? this.timeOut = setTimeout(function() {
                        this.onAutoSpin(),
                        this.speed = 400
                    }
                    .bind(this), this.speed) : this.resetSpin()
            },
            onData: function(t) {
                void 0 !== t.user && (this.userData(t.user),
                cc.RedT.userData(t.user)),
                void 0 !== t.VuongQuocRed && this.VuongQuocRed(t.VuongQuocRed),
                void 0 !== t.mini && cc.RedT.MiniPanel.onData(t.mini),
                void 0 !== t.TopHu && cc.RedT.MiniPanel.TopHu.onData(t.TopHu),
                void 0 !== t.taixiu && cc.RedT.MiniPanel.TaiXiu.TX_Main.onData(t.taixiu)
            },
            userData: function(t) {
                this.red ? this.taikhoan.string = n.numberWithCommas(t.red) : this.taikhoan.string = n.numberWithCommas(t.xu)
            },
            VuongQuocRed: function(t) {
                var e = this;
                void 0 !== t.status && (1 === t.status ? (this.buttonStop.active = !!this.isAuto,
                this.buttonAuto.active = !this.buttonStop.active,
                Promise.all(t.cel.map(function(t, i) {
                    Promise.all(t.map(function(t, n) {
                        e.reels[i].icons[n].setIcon(t, !0)
                    }))
                })),
                this.runReels(),
                this.H_line_win = t.line_win,
                this.H_win = t.win,
                this.H_free = t.free,
                this.isBonus = t.isBonus,
                this.isNoHu = t.isNoHu,
                this.isBigWin = t.isBigWin,
                this.isFree = t.isFree,
                this.isFreeSpin = !!t.free) : this.resetSpin()),
                void 0 !== t.bonus && this.gameBonus.onData(t.bonus),
                void 0 !== t.log && this.dialog.history.onData(t.log),
                void 0 !== t.top && this.dialog.top.onData(t.top),
                void 0 !== t.notice && this.addNotice(t.notice)
            },
            onGetSpin: function() {
                cc.RedT.send({
                    g: {
                        vq_red: {
                            spin: {
                                cuoc: n.getOnlyNumberInString(this.bet.string),
                                red: this.red,
                                line: this.Line.data
                            }
                        }
                    }
                })
            },
            addNotice: function(t) {
                var e = cc.instantiate(this.prefabNotice);
                e.getComponent("mini_warning").text.string = t,
                this.nodeNotice.addChild(e)
            },
            backGame: function() {
                this.loading.active = !0,
                void 0 !== this.timeOut && clearTimeout(this.timeOut),
                cc.director.loadScene("MainGame")
            },
            signOut: function() {
                cc.director.loadScene("MainGame", function() {
                    cc.RedT.inGame.signOut()
                })
            },
            onGetHu: function() {
                var t = this;
                if (void 0 !== cc.RedT.setting.topHu.data) {
                    var e = this
                      , i = n.getOnlyNumberInString(e.bet.string);
                    Promise.all(cc.RedT.setting.topHu.data.vq_red.filter(function(t) {
                        return t.type == i && t.red == e.red
                    })).then(function(e) {
                        var i = n.getOnlyNumberInString(t.hu.string)
                          , o = e[0].bet;
                        i - o != 0 && n.numberTo(t.hu, i, o, 2e3, !0)
                    })
                }
            },
            BangThuongToggle: function() {
                cc.RedT.audio.playClick(),
                this.bangThuong.active = !this.bangThuong.active
            },
            playMusic: function() {
                this.audioBG.play()
            },
            pauseMusic: function() {
                this.audioBG.pause()
            }
        }),
        cc._RF.pop()
    }
    , {
        Helper: "Helper",
        Notice: "Notice",
        VQRed_dialog: "VQRed_dialog",
        VuongQuocRed_line: "VuongQuocRed_line",
        VuongQuocRed_playBonus: "VuongQuocRed_playBonus",
        VuongQuocRed_reel: "VuongQuocRed_reel"
    }],
    XoSo_History: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "6525embjElLuYUiOmITMU6B", "XoSo_History");
        var n = t("XoSo_MBHistory");
        cc.Class({
            extends: cc.Component,
            properties: {
                MienBac: n
            },
            onData: function(t) {
                void 0 !== t.mb && (console.log(t.mb),
                this.MienBac.onData(t.mb))
            }
        }),
        cc._RF.pop()
    }
    , {
        XoSo_MBHistory: "XoSo_MBHistory"
    }],
    XoSo_KetQua: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "05eacVPi8xBKbT1lt1xSw6v", "XoSo_KetQua");
        var n = t("kq_xsmb");
        cc.Class({
            extends: cc.Component,
            properties: {
                MienBac: n
            },
            onData: function(t) {
                void 0 !== t.mb && this.MienBac.onData(t.mb)
            }
        }),
        cc._RF.pop()
    }
    , {
        kq_xsmb: "kq_xsmb"
    }],
    XoSo_MBHistory_item: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "ac3343HcChC0o2BYBlNuPKt", "XoSo_MBHistory_item"),
        cc.Class({
            extends: cc.Component,
            properties: {
                bg: cc.Node,
                time: cc.Label,
                loai: cc.Label,
                so: cc.Label,
                diem: cc.Label,
                cuoc: cc.Label,
                win: cc.Label,
                status: cc.Label
            }
        }),
        cc._RF.pop()
    }
    , {}],
    XoSo_MBHistory: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "06a9fZAyFBBtKSyOPZt3z5t", "XoSo_MBHistory");
        var n = t("Helper");
        cc.Class({
            extends: cc.Component,
            properties: {
                page: cc.Prefab,
                content: cc.Node
            },
            onLoad: function() {
                var t = this
                  , e = cc.instantiate(this.page);
                e.y = -324,
                this.node.addChild(e),
                this.page = e.getComponent("Pagination"),
                this.page.init(this),
                Promise.all(this.content.children.map(function(t) {
                    return t.getComponent("XoSo_MBHistory_item")
                })).then(function(e) {
                    t.content = e
                }),
                this.get_data()
            },
            get_data: function() {
                var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
                cc.RedT.send({
                    g: {
                        xs: {
                            mb: {
                                history: t
                            }
                        }
                    }
                })
            },
            onData: function(t) {
                var e = this;
                this.page.onSet(t.page, t.kmess, t.total),
                this.content.forEach(function(i, o) {
                    var c = t.data[o];
                    void 0 !== c ? (i.node.active = !0,
                    i.bg.active = o % 2,
                    i.time.string = n.getStringDateByTime(c.time),
                    i.loai.string = e.getLoai(c.type),
                    i.so.string = c.so.join(", "),
                    i.diem.string = n.numberWithCommas(c.diem),
                    i.cuoc.string = n.numberWithCommas(c.cuoc),
                    i.win.string = n.numberWithCommas(c.win),
                    i.status.string = c.thanhtoan ? "\u0110\xe3 S\u1ed5" : "Ch\u1edd S\u1ed5",
                    i.status.node.color = c.thanhtoan ? cc.color(0, 255, 0, 255) : cc.color(255, 214, 0, 255)) : i.node.active = !1
                })
            },
            getLoai: function(t) {
                switch (t) {
                case "lo2":
                    return "L\xf4 2 S\u1ed1";
                case "lo21k":
                    return "L\xf4 2 S\u1ed1 1k";
                case "lo3":
                    return "L\xf4 3 S\u1ed1";
                case "lo4":
                    return "L\xf4 4 S\u1ed1";
                case "xien2":
                    return "Xi\xean 2";
                case "xien3":
                    return "Xi\xean 3";
                case "xien4":
                    return "Xi\xean 4";
                case "de":
                    return "\u0110\u1ec1";
                case "daude":
                    return "\u0110\u1ea7u \u0110\u1ec1";
                case "degiai7":
                    return "\u0110\u1ec1 Gi\u1ea3i 7";
                case "degiai1":
                    return "\u0110\u1ec1 Gi\u1ea3i Nh\u1ea5t";
                case "3cang":
                    return "3 C\xe0ng";
                case "4cang":
                    return "4 C\xe0ng";
                case "dau":
                    return "\u0110\u1ea7u";
                case "duoi":
                    return "\u0110u\xf4i";
                case "truot4":
                    return "Tr\u01b0\u1ee3t 4";
                case "truot8":
                    return "Tr\u01b0\u1ee3t 8";
                case "truot10":
                    return "Tr\u01b0\u1ee3t 10"
                }
            }
        }),
        cc._RF.pop()
    }
    , {
        Helper: "Helper"
    }],
    XoSo_Main_Main: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "e57d5GbJYdPJaTehdXI/JqM", "XoSo_Main_Main");
        var n = t("Helper").numberPad;
        cc.Class({
            extends: cc.Component,
            properties: {
                time_mb: cc.Label
            },
            update: function(t) {
                var e = new Date;
                e.setHours(18, 0, 0, 0, 0);
                var i = (e = e.getTime()) - (new Date).getTime()
                  , o = Math.floor(i % 864e5 / 36e5)
                  , c = Math.floor(i % 36e5 / 6e4)
                  , s = Math.floor(i % 6e4 / 1e3);
                this.time_mb.string = i < 0 ? "" : n(o, 2) + ":" + n(c, 2) + ":" + n(s, 2)
            }
        }),
        cc._RF.pop()
    }
    , {
        Helper: "Helper"
    }],
    XoSo_Main: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "949d6KzSglCXrlqSMpvyQvX", "XoSo_Main");
        var n = t("XoSo_History")
          , o = t("XoSo_KetQua");
        cc.Class({
            extends: cc.Component,
            properties: {
                right: cc.Node,
                History: n,
                KetQua: o
            },
            init: function(t) {
                this.RedT = t
            },
            showMain: function() {
                this.right.children.forEach(function(t) {
                    "Main" === t.name ? t.active = !0 : t.active = !1
                })
            },
            onHistoryClick: function(t, e) {
                this.RedT.position = "History",
                this.right.children.forEach(function(t) {
                    "History" === t.name ? (t.active = !0,
                    t.children.forEach(function(t) {
                        t.name === e ? t.active = !0 : t.active = !1
                    })) : t.active = !1
                })
            },
            onKetQuaClick: function(t, e) {
                this.RedT.position = "KetQua",
                this.right.children.forEach(function(t) {
                    "KetQua" === t.name ? (t.active = !0,
                    t.children.forEach(function(t) {
                        t.name === e ? t.active = !0 : t.active = !1
                    })) : t.active = !1
                })
            }
        }),
        cc._RF.pop()
    }
    , {
        XoSo_History: "XoSo_History",
        XoSo_KetQua: "XoSo_KetQua"
    }],
    XoSo_MienBac: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "479d04nY+1D8at8J2cAuNJP", "XoSo_MienBac"),
        cc.Class({
            extends: cc.Component,
            properties: {
                header: cc.Node,
                body: cc.Node
            },
            onSelectType: function(t) {
                var e = t.target.name;
                this.header.children.forEach(function(t) {
                    t.name === e ? (t.pauseSystemEvents(),
                    t.opacity = 255) : (t.resumeSystemEvents(),
                    t.opacity = 99)
                }),
                this.body.children.forEach(function(t) {
                    t.name === e ? t.active = !0 : t.active = !1
                })
            }
        }),
        cc._RF.pop()
    }
    , {}],
    XoSo_select_item: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "61675TPqG5KgLFHTaCss4/w", "XoSo_select_item"),
        cc.Class({
            extends: cc.Component,
            properties: {
                nodeOn: cc.Node,
                nodeOff: cc.Node,
                text: cc.Label,
                select: !1
            },
            init: function(t) {
                this.RedT = t
            },
            onChanger: function() {
                this.select = !this.select,
                this.nodeOn.active = this.select,
                this.nodeOff.active = !this.select
            },
            onClickSelect: function() {
                this.onChanger(),
                this.RedT.refreshH(this)
            },
            selectOn: function() {
                this.select = !0,
                this.nodeOn.active = !0,
                this.nodeOff.active = !1
            },
            selectOff: function() {
                this.select = !1,
                this.nodeOn.active = !1,
                this.nodeOff.active = !0
            }
        }),
        cc._RF.pop()
    }
    , {}],
    XoSo: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "69933PZVIFBOZhrxWlp0GLT", "XoSo");
        var n = t("Helper")
          , o = t("Notice")
          , c = t("XoSo_Main");
        cc.Class({
            extends: cc.Component,
            properties: {
                redhat: cc.Node,
                balans: cc.Label,
                username: cc.Label,
                today: cc.Label,
                nodeNotice: cc.Node,
                prefabNotice: cc.Prefab,
                MiniPanel: cc.Prefab,
                loading: cc.Node,
                notice: o,
                XoSo_Main: c,
                games: cc.Node,
                position: ""
            },
            onLoad: function() {
                cc.RedT.inGame = this;
                var t = cc.instantiate(this.MiniPanel);
                cc.RedT.MiniPanel = t.getComponent("MiniPanel"),
                this.redhat.insertChild(t),
                cc.RedT.send({
                    scene: "xo_so"
                }),
                this.username.string = cc.RedT.user.name,
                this.balans.string = n.numberWithCommas(cc.RedT.user.red),
                this.XoSo_Main.init(this)
            },
            onData: function(t) {
                console.log(t),
                void 0 !== t.user && (this.userData(t.user),
                cc.RedT.userData(t.user)),
                void 0 !== t.XoSo && this.XoSo(t.XoSo),
                void 0 !== t.mini && cc.RedT.MiniPanel.onData(t.mini),
                void 0 !== t.TopHu && cc.RedT.MiniPanel.TopHu.onData(t.TopHu),
                void 0 !== t.taixiu && cc.RedT.MiniPanel.TaiXiu.TX_Main.onData(t.taixiu),
                void 0 !== t.notice && this.notice.show(t.notice)
            },
            XoSo: function(t) {
                void 0 !== t.notice && this.addNotice(t.notice),
                void 0 !== t.history && this.XoSo_Main.History.onData(t.history),
                void 0 !== t.kq && this.XoSo_Main.KetQua.onData(t.kq)
            },
            userData: function(t) {
                this.balans.string = n.numberWithCommas(t.red)
            },
            addNotice: function(t) {
                var e = cc.instantiate(this.prefabNotice);
                e.getComponent("mini_warning").text.string = t,
                this.nodeNotice.addChild(e)
            },
            backGame: function() {
                switch (this.position) {
                case "Main":
                    this.loading.active = !0,
                    void 0 !== this.timeOut && clearTimeout(this.timeOut),
                    cc.director.loadScene("MainGame");
                    break;
                case "MienBac":
                    this.onSelectDat(null, "Main");
                    break;
                case "History":
                case "KetQua":
                    this.XoSo_Main.showMain(),
                    this.onSelectDat(null, "Main")
                }
            },
            signOut: function() {
                cc.director.loadScene("MainGame", function() {
                    cc.RedT.inGame.signOut()
                })
            },
            update: function() {
                var t = new Date;
                this.today.string = this.day(t.getDay()) + " " + n.addZero10(t.getDate()) + "/" + n.addZero10(t.getMonth() + 1) + "/" + t.getFullYear() + " " + n.addZero10(t.getHours()) + ":" + n.addZero10(t.getMinutes()) + ":" + n.addZero10(t.getSeconds())
            },
            day: function(t) {
                var e = new Array(7);
                return e[0] = "CN",
                e[1] = "T2",
                e[2] = "T3",
                e[3] = "T4",
                e[4] = "T5",
                e[5] = "T6",
                e[6] = "T7",
                e[t]
            },
            onSelectDat: function(t, e) {
                this.position = e,
                this.games.children.forEach(function(t) {
                    t.name === e ? t.active = !0 : t.active = !1
                })
            }
        }),
        cc._RF.pop()
    }
    , {
        Helper: "Helper",
        Notice: "Notice",
        XoSo_Main: "XoSo_Main"
    }],
    XocXoc_dialog: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "c4aaeEmL4tMTYKZKZDHN9hV", "XocXoc_dialog");
        var n = t("XocXoc_history")
          , o = t("XocXoc_top");
        cc.Class({
            extends: cc.Component,
            properties: {
                history: n,
                top: o
            },
            init: function() {
                this.actionShow = cc.spawn(cc.scaleTo(.5, 1).easing(cc.easeBackOut(2.5)), cc.fadeTo(.5, 255)),
                this.objShow = null,
                this.objTmp = null
            },
            onClickBack: function() {
                cc.RedT.audio.playUnClick(),
                this.onBack()
            },
            onBack: function() {
                null != this.objShow ? void 0 == this.objShow.previous || null == this.objShow.previous ? (this.objShow.active = !1,
                this.node.active = !1,
                this.objShow = null) : (this.objTmp = this.objShow,
                this.objShow = this.objShow.previous,
                this.objTmp.previous = null,
                this.objTmp.active = !1,
                this.objShow.active = !0,
                this.objTmp = null) : this.node.active = !1
            },
            onClosePrevious: function(t) {
                void 0 !== t.previous && null !== t.previous && (this.onClosePrevious(t.previous),
                delete t.previous),
                t.active = !1
            },
            onCloseDialog: function() {
                null != this.objShow ? void 0 == this.objShow.previous || null == this.objShow.previous ? (this.objShow.active = this.node.active = !1,
                this.objShow = null) : (this.onClosePrevious(this.objShow.previous),
                this.objShow.active = this.node.active = !1,
                delete this.objShow.previous,
                this.objShow = null) : this.node.active = !1
            },
            resetSizeDialog: function(t) {
                t.stopAllActions(),
                t.scale = .5,
                t.opacity = 0
            },
            showHistory: function() {
                this.node.active = this.history.node.active = !0,
                this.objShow = this.history.node
            },
            showTop: function() {
                this.node.active = this.top.node.active = !0,
                this.objShow = this.top.node
            }
        }),
        cc._RF.pop()
    }
    , {
        XocXoc_history: "XocXoc_history",
        XocXoc_top: "XocXoc_top"
    }],
    XocXoc_history_item: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "281e41bbTJA6rvy6BRfTh1a", "XocXoc_history_item"),
        cc.Class({
            extends: cc.Component,
            properties: {
                bg: cc.Node,
                time: cc.Label,
                phien: cc.Label,
                kqSprite: cc.Sprite,
                kqLabel: cc.Label,
                chan: cc.Label,
                le: cc.Label,
                red3: cc.Label,
                red4: cc.Label,
                white3: cc.Label,
                white4: cc.Label,
                win: cc.Label
            }
        }),
        cc._RF.pop()
    }
    , {}],
    XocXoc_history: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "358d0RyfQlNvKbc/4deKLy1", "XocXoc_history");
        var n = t("Helper");
        cc.Class({
            extends: cc.Component,
            properties: {
                page: cc.Prefab,
                content: cc.Node,
                cointRed: cc.Node,
                cointXu: cc.Node,
                iconRed: cc.SpriteFrame,
                iconWhite: cc.SpriteFrame,
                red: !0
            },
            onLoad: function() {
                var t = this
                  , e = cc.instantiate(this.page);
                e.y = -263,
                this.node.addChild(e),
                this.page = e.getComponent("Pagination"),
                Promise.all(this.content.children.map(function(t) {
                    return t.getComponent("XocXoc_history_item")
                })).then(function(e) {
                    t.content = e
                }),
                this.page.init(this)
            },
            onEnable: function() {
                this.get_data()
            },
            get_data: function() {
                var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
                cc.RedT.send({
                    g: {
                        xocxoc: {
                            log: {
                                red: this.red,
                                page: t
                            }
                        }
                    }
                })
            },
            changerCoint: function() {
                this.red = !this.red,
                this.cointRed.active = !this.cointRed.active,
                this.cointXu.active = !this.cointXu.active,
                this.get_data()
            },
            onData: function(t) {
                var e = this;
                this.page.onSet(t.page, t.kmess, t.total),
                Promise.all(this.content.map(function(i, o) {
                    var c = t.data[o];
                    if (void 0 !== c) {
                        i.node.active = !0,
                        i.bg.active = o % 2,
                        i.time.string = n.getStringDateByTime(c.time),
                        i.phien.string = c.phien;
                        var s = 0;
                        c.kq.forEach(function(t) {
                            t && s++
                        }),
                        i.kqSprite.spriteFrame = 0 === s ? e.iconRed : s % 2 ? e.iconRed : e.iconWhite,
                        i.kqLabel.string = 0 === s ? 4 : s,
                        i.chan.string = n.numberWithCommas(c.chan),
                        i.le.string = n.numberWithCommas(c.le),
                        i.red3.string = n.numberWithCommas(c.red3),
                        i.red4.string = n.numberWithCommas(c.red4),
                        i.white3.string = n.numberWithCommas(c.white3),
                        i.white4.string = n.numberWithCommas(c.white4),
                        i.win.string = n.numberWithCommas(c.betwin),
                        s % 2 ? (i.le.node.color = cc.Color.YELLOW,
                        i.chan.node.color = cc.Color.WHITE) : (i.chan.node.color = cc.Color.YELLOW,
                        i.le.node.color = cc.Color.WHITE),
                        i.white4.node.color = 0 === s ? cc.Color.YELLOW : cc.Color.WHITE,
                        i.white3.node.color = 1 === s ? cc.Color.YELLOW : cc.Color.WHITE,
                        i.red3.node.color = 3 === s ? cc.Color.YELLOW : cc.Color.WHITE,
                        i.red4.node.color = 4 === s ? cc.Color.YELLOW : cc.Color.WHITE
                    } else
                        i.node.active = !1
                }))
            }
        }),
        cc._RF.pop()
    }
    , {
        Helper: "Helper"
    }],
    XocXoc_top: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "b5de3R6mw5PGbEgZCU2QLsG", "XocXoc_top"),
        cc.Class({
            extends: cc.Component,
            properties: {},
            start: function() {}
        }),
        cc._RF.pop()
    }
    , {}],
    XocXoc: [function(t, e, i) {
        "use strict";
        function n(t, e) {
            return h(t) || a(t, e) || c(t, e) || o()
        }
        function o() {
            throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
        }
        function c(t, e) {
            if (t) {
                if ("string" == typeof t)
                    return s(t, e);
                var i = Object.prototype.toString.call(t).slice(8, -1);
                return "Object" === i && t.constructor && (i = t.constructor.name),
                "Map" === i || "Set" === i ? Array.from(i) : "Arguments" === i || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(i) ? s(t, e) : void 0
            }
        }
        function s(t, e) {
            (null == e || e > t.length) && (e = t.length);
            for (var i = 0, n = new Array(e); i < e; i++)
                n[i] = t[i];
            return n
        }
        function a(t, e) {
            if ("undefined" != typeof Symbol && Symbol.iterator in Object(t)) {
                var i = []
                  , n = !0
                  , o = !1
                  , c = void 0;
                try {
                    for (var s, a = t[Symbol.iterator](); !(n = (s = a.next()).done) && (i.push(s.value),
                    !e || i.length !== e); n = !0)
                        ;
                } catch (t) {
                    o = !0,
                    c = t
                } finally {
                    try {
                        n || null == a.return || a.return()
                    } finally {
                        if (o)
                            throw c
                    }
                }
                return i
            }
        }
        function h(t) {
            if (Array.isArray(t))
                return t
        }
        cc._RF.push(e, "24723lmj75OaaA5CAEsELDw", "XocXoc");
        var r = t("Helper")
          , u = t("Notice")
          , d = t("XocXoc_dialog");
        cc.Class({
            extends: cc.Component,
            properties: {
                audioMoBat: cc.AudioSource,
                audioSingleChip: cc.AudioSource,
                audioMultiChip: cc.AudioSource,
                audioXocDia: cc.AudioSource,
                audioMultiChip2: cc.AudioSource,
                audioMultiChip3: cc.AudioSource,
                audioMultiChip4: cc.AudioSource,
                audioMultiChip5: cc.AudioSource,
                box_chan: cc.Node,
                box_le: cc.Node,
                box_red3: cc.Node,
                box_red4: cc.Node,
                box_white3: cc.Node,
                box_white4: cc.Node,
                total_chan: cc.Label,
                total_le: cc.Label,
                total_red3: cc.Label,
                total_red4: cc.Label,
                total_white3: cc.Label,
                total_white4: cc.Label,
                me_chan: cc.Label,
                me_le: cc.Label,
                me_red3: cc.Label,
                me_red4: cc.Label,
                me_white3: cc.Label,
                me_white4: cc.Label,
                me_name: cc.Label,
                me_balans: cc.Label,
                labelTime: cc.Label,
                timeWait: cc.Label,
                nodeWait: cc.Node,
                box_chip: cc.Node,
                users_bg: cc.Node,
                users_count: cc.Label,
                nodeBat: cc.Node,
                chip_1000: cc.SpriteFrame,
                chip_10000: cc.SpriteFrame,
                chip_50000: cc.SpriteFrame,
                chip_100000: cc.SpriteFrame,
                chip_1000000: cc.SpriteFrame,
                dot_red: cc.SpriteFrame,
                dot_white: cc.SpriteFrame,
                dot: {
                    default: [],
                    type: cc.Sprite
                },
                log_chan: cc.Label,
                log_le: cc.Label,
                log_top: cc.Node,
                logMain: cc.Node,
                redH: cc.Node,
                miniNotice: cc.Node,
                Animation: cc.Animation,
                prefabNotice: cc.Prefab,
                bet: cc.Node,
                nodeRed: cc.Node,
                nodeXu: cc.Node,
                MiniPanel: cc.Prefab,
                loading: cc.Node,
                notice: u,
                dialog: d,
                red: !0
            },
            ctor: function() {
                this.logs = [],
                this.nan = !1,
                this.cuoc = "1000",
                this.actionBatOpen = cc.moveTo(.5, cc.v2(0, 246)),
                this.actionBatClose = cc.sequence(cc.callFunc(function() {
                    this.resetData()
                }, this), cc.moveTo(.5, cc.v2(0, 0)), cc.delayTime(.5), cc.callFunc(function() {
                    this.audioXocDia.play(),
                    this.Animation.play()
                }, this)),
                this.maxDot = {
                    x: 44,
                    y: 44
                },
                this.maxBox1_3 = {
                    x: 103,
                    y: 104
                },
                this.maxBox1_1 = {
                    x: 121,
                    y: 184
                },
                this.clients = {
                    red: {
                        chan: 0,
                        le: 0,
                        red3: 0,
                        red4: 0,
                        white3: 0,
                        white4: 0
                    },
                    xu: {
                        chan: 0,
                        le: 0,
                        red3: 0,
                        red4: 0,
                        white3: 0,
                        white4: 0
                    }
                },
                this.users = {
                    red: {
                        chan: 0,
                        le: 0,
                        red3: 0,
                        red4: 0,
                        white3: 0,
                        white4: 0
                    },
                    xu: {
                        chan: 0,
                        le: 0,
                        red3: 0,
                        red4: 0,
                        white3: 0,
                        white4: 0
                    }
                }
            },
            onLoad: function() {
                cc.RedT.inGame = this;
                var t = cc.instantiate(this.MiniPanel);
                cc.RedT.MiniPanel = t.getComponent("MiniPanel"),
                this.redH.insertChild(t),
                this.logMain = this.logMain.children.map(function(t) {
                    return t.children[0].getComponent(cc.Sprite)
                }),
                this.logMain.reverse(),
                this.log_top = this.log_top.children.map(function(t) {
                    var e = {
                        cell: t
                    }
                      , i = t.children.map(function(t) {
                        return {
                            c: t.children[0].getComponent(cc.Sprite),
                            t: t.children[1].getComponent(cc.Label)
                        }
                    });
                    return i.reverse(),
                    e.data = i,
                    e
                }),
                this.log_top.reverse(),
                this.me_name.string = cc.RedT.user.name,
                this.me_balans.string = r.numberWithCommas(cc.RedT.user.red),
                cc.RedT.send({
                    scene: "xocxoc",
                    g: {
                        xocxoc: {
                            ingame: !0
                        }
                    }
                })
            },
            onData: function(t) {
                void 0 !== t.user && (this.userData(t.user),
                cc.RedT.userData(t.user)),
                void 0 !== t.xocxoc && this.xocxoc(t.xocxoc),
                void 0 !== t.mini && cc.RedT.MiniPanel.onData(t.mini),
                void 0 !== t.TopHu && cc.RedT.MiniPanel.TopHu.onData(t.TopHu),
                void 0 !== t.taixiu && cc.RedT.MiniPanel.TaiXiu.TX_Main.onData(t.taixiu)
            },
            backGame: function() {
                clearInterval(this.timeInterval),
                cc.RedT.send({
                    g: {
                        xocxoc: {
                            outgame: !0
                        }
                    }
                }),
                this.loading.active = !0,
                void 0 !== this.timeOut && clearTimeout(this.timeOut),
                cc.director.loadScene("MainGame")
            },
            signOut: function() {
                clearInterval(this.timeInterval),
                cc.director.loadScene("MainGame", function() {
                    cc.RedT.inGame.signOut()
                })
            },
            userData: function(t) {
                this.red ? this.me_balans.string = r.numberWithCommas(t.red) : this.me_balans.string = r.numberWithCommas(t.xu)
            },
            xocxoc: function(t) {
                t.ingame && this.xocxocIngame(t.ingame),
                t.finish && this.xocxocFinish(t.finish),
                t.history && this.dialog.history.onData(t.history),
                t.top,
                t.status && this.status(t.status),
                t.chip && this.clientsChip(t.chip),
                t.mechip && this.meChip(t.mechip),
                t.client && this.updateClient(t.client),
                t.me && this.updateMe(t.me),
                void 0 !== t.notice && this.addNotice(t.notice)
            },
            xocxocIngame: function(t) {
                t.client && this.countClient(t.client),
                t.chip && this.ingameChip(t.chip),
                t.time && (this.time_remain = t.time - 1,
                this.playTime(),
                this.time_remain > 32 && t.logs.length && (this.nodeBat.position = cc.v2(0, 246),
                this.setDot([t.logs[0].red1, t.logs[0].red2, t.logs[0].red3, t.logs[0].red4]))),
                t.data && this.updateData(t.data),
                t.logs && (this.logs = t.logs,
                this.setLogs()),
                t.me && this.updateMe(t.me),
                t.chats
            },
            ingameChip: function(t) {
                for (var e = 0, i = Object.entries(t); e < i.length; e++) {
                    var o = n(i[e], 2)
                      , c = o[0]
                      , s = o[1]
                      , a = this.maxBox1_3;
                    switch (t.box) {
                    case "chan":
                    case "le":
                        a = this.maxBox1_1
                    }
                    for (var h = 0, r = Object.entries(s); h < r.length; h++) {
                        var u = n(r[h], 2)
                          , d = u[0]
                          , l = u[1];
                        if (l > 0)
                            for (; l; ) {
                                var p = Math.random() * (a.x + 1) >> 0
                                  , g = Math.random() * (a.y + 1) >> 0
                                  , m = new cc.Node;
                                (m = m.addComponent(cc.Sprite)).spriteFrame = this["chip_" + d],
                                m.node.position = cc.v2(p, g),
                                m.node.scale = .3,
                                this["box_" + c].children[1].addChild(m.node),
                                l--
                            }
                    }
                }
            },
            xocxocFinish: function(t) {
                var e = {
                    red1: t[0],
                    red2: t[1],
                    red3: t[2],
                    red4: t[3]
                };
                this.logs.unshift(e),
                this.logs.length > 48 && this.logs.pop(),
                this.setDot(t),
                this.labelTime.node.active = !1,
                this.time_remain = 43,
                this.playTime(),
                this.nan || this.FinishTT()
            },
            FinishTT: function() {
                this.audioMoBat.play(),
                this.nodeBat.runAction(cc.sequence(this.actionBatOpen, cc.callFunc(this.showKQ, this), cc.delayTime(1), cc.callFunc(this.showKQ2, this))),
                this.setLogs()
            },
            showKQ: function() {
                var t = 0;
                switch (Object.values(this.logs[0]).forEach(function(e) {
                    e && t++
                }),
                t % 2 ? this.box_le.children[0].active = !0 : this.box_chan.children[0].active = !0,
                t) {
                case 0:
                    this.box_white4.children[0].active = !0;
                    break;
                case 1:
                    this.box_white3.children[0].active = !0;
                    break;
                case 3:
                    this.box_red3.children[0].active = !0;
                    break;
                case 4:
                    this.box_red4.children[0].active = !0
                }
            },
            showKQ2: function() {
                var t = 0
                  , e = 0
                  , i = null
                  , n = null
                  , o = 0;
                Object.values(this.logs[0]).forEach(function(t) {
                    t && o++
                });
                var c = this.box_chip.parent.convertToWorldSpaceAR(this.box_chip.position)
                  , s = null;
                o % 2 ? (i = this.box_le.children[1],
                t += this.box_chan.children[1].children.length,
                s = this.box_chan.children[1].convertToNodeSpaceAR(c),
                Promise.all(this.box_chan.children[1].children.map(function(t) {
                    t.runAction(cc.spawn(cc.scaleTo(.4, .5), cc.moveTo(.4, s)))
                }))) : (i = this.box_chan.children[1],
                t += this.box_le.children[1].children.length,
                s = this.box_le.children[1].convertToNodeSpaceAR(c),
                Promise.all(this.box_le.children[1].children.map(function(t) {
                    t.runAction(cc.spawn(cc.scaleTo(.4, .5), cc.moveTo(.4, s)))
                })));
                var a = this.box_red3.children[1].convertToNodeSpaceAR(c)
                  , h = this.box_red4.children[1].convertToNodeSpaceAR(c)
                  , r = this.box_white3.children[1].convertToNodeSpaceAR(c)
                  , u = this.box_white4.children[1].convertToNodeSpaceAR(c);
                switch (o) {
                case 0:
                    n = this.box_white4.children[1],
                    t += this.box_red3.children[1].children.length + this.box_red4.children[1].children.length + this.box_white3.children[1].children.length,
                    Promise.all(this.box_red3.children[1].children.map(function(t) {
                        t.runAction(cc.spawn(cc.scaleTo(.4, .5), cc.moveTo(.4, a)))
                    })),
                    Promise.all(this.box_red4.children[1].children.map(function(t) {
                        t.runAction(cc.spawn(cc.scaleTo(.4, .5), cc.moveTo(.4, h)))
                    })),
                    Promise.all(this.box_white3.children[1].children.map(function(t) {
                        t.runAction(cc.spawn(cc.scaleTo(.4, .5), cc.moveTo(.4, r)))
                    }));
                    break;
                case 1:
                    n = this.box_white3.children[1],
                    t += this.box_red3.children[1].children.length + this.box_red4.children[1].children.length + this.box_white4.children[1].children.length,
                    Promise.all(this.box_red3.children[1].children.map(function(t) {
                        t.runAction(cc.spawn(cc.scaleTo(.4, .5), cc.moveTo(.4, a)))
                    })),
                    Promise.all(this.box_red4.children[1].children.map(function(t) {
                        t.runAction(cc.spawn(cc.scaleTo(.4, .5), cc.moveTo(.4, h)))
                    })),
                    Promise.all(this.box_white4.children[1].children.map(function(t) {
                        t.runAction(cc.spawn(cc.scaleTo(.4, .5), cc.moveTo(.4, u)))
                    }));
                    break;
                case 2:
                    t += this.box_red3.children[1].children.length + this.box_red4.children[1].children.length + this.box_white3.children[1].children.length + this.box_white4.children[1].children.length,
                    Promise.all(this.box_red3.children[1].children.map(function(t) {
                        t.runAction(cc.spawn(cc.scaleTo(.4, .5), cc.moveTo(.4, a)))
                    })),
                    Promise.all(this.box_red4.children[1].children.map(function(t) {
                        t.runAction(cc.spawn(cc.scaleTo(.4, .5), cc.moveTo(.4, h)))
                    })),
                    Promise.all(this.box_white3.children[1].children.map(function(t) {
                        t.runAction(cc.spawn(cc.scaleTo(.4, .5), cc.moveTo(.4, u)))
                    })),
                    Promise.all(this.box_white4.children[1].children.map(function(t) {
                        t.runAction(cc.spawn(cc.scaleTo(.4, .5), cc.moveTo(.4, u)))
                    }));
                    break;
                case 3:
                    n = this.box_red3.children[1],
                    t += this.box_white3.children[1].children.length + this.box_red4.children[1].children.length + this.box_white4.children[1].children.length,
                    Promise.all(this.box_white3.children[1].children.map(function(t) {
                        t.runAction(cc.spawn(cc.scaleTo(.4, .5), cc.moveTo(.4, r)))
                    })),
                    Promise.all(this.box_red4.children[1].children.map(function(t) {
                        t.runAction(cc.spawn(cc.scaleTo(.4, .5), cc.moveTo(.4, h)))
                    })),
                    Promise.all(this.box_white4.children[1].children.map(function(t) {
                        t.runAction(cc.spawn(cc.scaleTo(.4, .5), cc.moveTo(.4, u)))
                    }));
                    break;
                case 4:
                    n = this.box_red4.children[1],
                    t += this.box_white3.children[1].children.length + this.box_red3.children[1].children.length + this.box_white4.children[1].children.length,
                    Promise.all(this.box_white3.children[1].children.map(function(t) {
                        t.runAction(cc.spawn(cc.scaleTo(.4, .5), cc.moveTo(.4, r)))
                    })),
                    Promise.all(this.box_red3.children[1].children.map(function(t) {
                        t.runAction(cc.spawn(cc.scaleTo(.4, .5), cc.moveTo(.4, a)))
                    })),
                    Promise.all(this.box_white4.children[1].children.map(function(t) {
                        t.runAction(cc.spawn(cc.scaleTo(.4, .5), cc.moveTo(.4, u)))
                    }))
                }
                t && this.audioMultiChip.play(),
                setTimeout(function() {
                    var t = this;
                    if (e += i.children.length,
                    i.children.forEach(function(e) {
                        var n = cc.instantiate(e);
                        n.position = s,
                        n.scale = .5;
                        var o = Math.random() * (t.maxBox1_1.x + 1) >> 0
                          , c = Math.random() * (t.maxBox1_1.y + 1) >> 0;
                        i.addChild(n),
                        n.runAction(cc.sequence(cc.spawn(cc.scaleTo(.4, .3), cc.moveTo(.4, cc.v2(o, c))), cc.sequence(cc.moveTo(.1, cc.v2(o, c - 6)), cc.moveTo(.1, cc.v2(o, c)))))
                    }),
                    n) {
                        e += n.children.length;
                        var o = n.convertToNodeSpaceAR(c);
                        n.children.forEach(function(e) {
                            var i = cc.instantiate(e);
                            i.position = o,
                            i.scale = .5;
                            var c = Math.random() * (t.maxBox1_3.x + 1) >> 0
                              , s = Math.random() * (t.maxBox1_3.y + 1) >> 0;
                            n.addChild(i),
                            i.runAction(cc.sequence(cc.spawn(cc.scaleTo(.4, .3), cc.moveTo(.4, cc.v2(c, s))), cc.sequence(cc.moveTo(.1, cc.v2(c, s - 6)), cc.moveTo(.1, cc.v2(c, s)))))
                        })
                    }
                    e && Promise.all([1, 2, 3, 4, 5].map(function(e) {
                        1 !== e ? t["audioMultiChip" + e].play() : t.audioMultiChip.play()
                    })),
                    setTimeout(function() {
                        var t = this.users_bg.parent.convertToWorldSpaceAR(this.users_bg.position)
                          , e = i.convertToNodeSpaceAR(t);
                        if (i.children.forEach(function(t) {
                            t.runAction(cc.spawn(cc.fadeTo(.4, 0), cc.moveTo(.4, e)))
                        }),
                        n) {
                            var o = n.convertToNodeSpaceAR(t);
                            n.children.forEach(function(t) {
                                t.runAction(cc.spawn(cc.fadeTo(.4, 0), cc.moveTo(.4, o)))
                            })
                        }
                    }
                    .bind(this), 3e3)
                }
                .bind(this), 1500)
            },
            setDot: function(t) {
                var e = this
                  , i = Math.random() * (this.maxDot.x + 1) >> 0
                  , n = Math.random() * (this.maxDot.y + 1) >> 0
                  , o = n - i;
                o > 22 && (n -= n / 1.4),
                this.dot[0].node.position = cc.v2(i, n),
                i = Math.random() * (this.maxDot.x + 1) >> 0,
                (o = (n = Math.random() * (this.maxDot.y + 1) >> 0) - i) > 22 && (n -= n / 1.4),
                this.dot[1].node.position = cc.v2(i, n),
                i = Math.random() * (this.maxDot.x + 1) >> 0,
                (o = (n = Math.random() * (this.maxDot.y + 1) >> 0) - i) > 22 && (n -= n / 1.4),
                this.dot[2].node.position = cc.v2(i, n),
                i = Math.random() * (this.maxDot.x + 1) >> 0,
                (o = (n = Math.random() * (this.maxDot.y + 1) >> 0) - i) > 22 && (n -= n / 1.4),
                this.dot[3].node.position = cc.v2(i, n),
                this.dot.forEach(function(i, n) {
                    var o = t[n];
                    i.spriteFrame = o ? e.dot_red : e.dot_white
                })
            },
            playTime: function() {
                void 0 !== this.timeInterval && clearInterval(this.timeInterval),
                this.timeInterval = setInterval(function() {
                    if (this.time_remain > 32) {
                        var t = r.numberPad(this.time_remain - 33, 2);
                        this.timeWait.string = t,
                        this.labelTime.node.active = !1,
                        this.nodeWait.active = !0
                    } else if (this.time_remain > 30)
                        this.labelTime.node.active = !1,
                        this.nodeWait.active = !1,
                        32 === this.time_remain && this.nodeBat.runAction(this.actionBatClose);
                    else if (this.time_remain > -1) {
                        t = r.numberPad(this.time_remain, 2);
                        this.labelTime.node.active = !0,
                        this.nodeWait.active = !1,
                        this.labelTime.string = t,
                        this.time_remain < 11 ? this.labelTime.node.color = cc.Color.RED : this.labelTime.node.color = cc.Color.WHITE
                    } else
                        clearInterval(this.timeInterval);
                    this.time_remain--
                }
                .bind(this), 1e3)
            },
            countClient: function(t) {
                this.users_count.string = t
            },
            updateData: function(t) {
                this.red ? (this.total_chan.string = t.red.chan > 0 ? r.numberWithCommas(t.red.chan) : "",
                this.total_le.string = t.red.le > 0 ? r.numberWithCommas(t.red.le) : "",
                this.total_red3.string = t.red.red3 > 0 ? r.numberWithCommas(t.red.red3) : "",
                this.total_red4.string = t.red.red4 > 0 ? r.numberWithCommas(t.red.red4) : "",
                this.total_white3.string = t.red.white3 > 0 ? r.numberWithCommas(t.red.white3) : "",
                this.total_white4.string = t.red.white4 > 0 ? r.numberWithCommas(t.red.white4) : "") : (this.total_chan.string = t.xu.chan > 0 ? r.numberWithCommas(t.xu.chan) : "",
                this.total_le.string = t.xu.le > 0 ? r.numberWithCommas(t.xu.le) : "",
                this.total_red3.string = t.xu.red3 > 0 ? r.numberWithCommas(t.xu.red3) : "",
                this.total_red4.string = t.xu.red4 > 0 ? r.numberWithCommas(t.xu.red4) : "",
                this.total_white3.string = t.xu.white3 > 0 ? r.numberWithCommas(t.xu.white3) : "",
                this.total_white4.string = t.xu.white4 > 0 ? r.numberWithCommas(t.xu.white4) : "")
            },
            resetData: function() {
                this.box_chan.children[1].removeAllChildren(),
                this.box_le.children[1].removeAllChildren(),
                this.box_white4.children[1].removeAllChildren(),
                this.box_white3.children[1].removeAllChildren(),
                this.box_red3.children[1].removeAllChildren(),
                this.box_red4.children[1].removeAllChildren(),
                this.box_chan.children[0].active = !1,
                this.box_le.children[0].active = !1,
                this.box_white4.children[0].active = !1,
                this.box_white3.children[0].active = !1,
                this.box_red3.children[0].active = !1,
                this.box_red4.children[0].active = !1,
                this.total_chan.string = "",
                this.total_le.string = "",
                this.total_red3.string = "",
                this.total_red4.string = "",
                this.total_white3.string = "",
                this.total_white4.string = "",
                this.me_chan.string = "",
                this.me_le.string = "",
                this.me_red3.string = "",
                this.me_red4.string = "",
                this.me_white3.string = "",
                this.me_white4.string = "",
                this.users.red.chan = 0,
                this.users.red.le = 0,
                this.users.red.red3 = 0,
                this.users.red.red4 = 0,
                this.users.red.white3 = 0,
                this.users.red.white4 = 0,
                this.users.xu.chan = 0,
                this.users.xu.le = 0,
                this.users.xu.red3 = 0,
                this.users.xu.red4 = 0,
                this.users.xu.white3 = 0,
                this.users.xu.white4 = 0,
                this.clients.red.chan = 0,
                this.clients.red.le = 0,
                this.clients.red.red3 = 0,
                this.clients.red.red4 = 0,
                this.clients.red.white3 = 0,
                this.clients.red.white4 = 0,
                this.clients.xu.chan = 0,
                this.clients.xu.le = 0,
                this.clients.xu.red3 = 0,
                this.clients.xu.red4 = 0,
                this.clients.xu.white3 = 0,
                this.clients.xu.white4 = 0
            },
            setLogs: function() {
                var t = this;
                this.logMain.forEach(function(e, i) {
                    var n = t.logs[i];
                    if (n) {
                        e.node.active = !0;
                        var o = 0;
                        (n = Object.values(n)).forEach(function(t) {
                            t && o++
                        }),
                        e.spriteFrame = o % 2 ? t.dot_red : t.dot_white
                    } else
                        e.node.active = !1
                });
                var e = -1
                  , i = []
                  , n = []
                  , o = 0
                  , c = 0
                  , s = t.logs.slice();
                s.reverse(),
                s.forEach(function(t) {
                    var o = 0;
                    Object.values(t).forEach(function(t) {
                        t && o++
                    });
                    var c = !(o % 2);
                    -1 === e && (e = c),
                    (c !== e || n.length > 3) && (e = c,
                    i.push(n),
                    n = []),
                    c === e && n.push(o)
                }),
                i.push(n),
                i.reverse(),
                i = i.slice(0, 12),
                this.log_top.forEach(function(e, n) {
                    var s = i[n];
                    s ? (e.cell.active = !0,
                    e.data.forEach(function(e, i) {
                        var n = s[i];
                        void 0 !== n ? (e.c.node.parent.active = !0,
                        e.c.spriteFrame = n % 2 ? t.dot_red : 4 === n ? t.dot_red : t.dot_white,
                        e.t.string = 0 === n ? 4 : n,
                        n % 2 ? c++ : o++) : e.c.node.parent.active = !1
                    })) : e.cell.active = !1
                }),
                this.log_chan.string = o,
                this.log_le.string = c
            },
            changerBet: function(t, e) {
                var i = t.target;
                this.cuoc = i.name,
                this.bet.children.forEach(function(t) {
                    t == i ? (t.children[0].active = !1,
                    t.children[1].active = !0,
                    t.pauseSystemEvents(),
                    t.opacity = 255) : (t.children[0].active = !0,
                    t.children[1].active = !1,
                    t.resumeSystemEvents(),
                    t.opacity = 99)
                })
            },
            changerCoint: function() {
                this.red = !this.red,
                this.nodeRed.active = !this.nodeRed.active,
                this.nodeXu.active = !this.nodeXu.active,
                this.updateMeCoint()
            },
            onCuoc: function(t, e) {
                cc.RedT.send({
                    g: {
                        xocxoc: {
                            cuoc: {
                                red: this.red,
                                cuoc: this.cuoc,
                                box: e
                            }
                        }
                    }
                })
            },
            addNotice: function(t) {
                var e = cc.instantiate(this.prefabNotice);
                e.getComponent("mini_warning").text.string = t,
                this.miniNotice.addChild(e)
            },
            clientsChip: function(t) {
                var e = null
                  , i = this.maxBox1_3;
                switch (t.box) {
                case "chan":
                    e = this.box_chan,
                    i = this.maxBox1_1;
                    break;
                case "le":
                    e = this.box_le,
                    i = this.maxBox1_1;
                    break;
                case "red3":
                    e = this.box_red3;
                    break;
                case "red4":
                    e = this.box_red4;
                    break;
                case "white3":
                    e = this.box_white3;
                    break;
                case "white4":
                    e = this.box_white4
                }
                var n = this.users_bg.parent.convertToWorldSpaceAR(this.users_bg.position);
                n = e.children[1].convertToNodeSpaceAR(n);
                var o = new cc.Node;
                (o = o.addComponent(cc.Sprite)).spriteFrame = this["chip_" + t.cuoc],
                o.node.position = n,
                o.node.scale = .67;
                var c = Math.random() * (i.x + 1) >> 0
                  , s = Math.random() * (i.y + 1) >> 0;
                e.children[1].addChild(o.node);
                var a = cc.instantiate(this.audioSingleChip.node);
                o.node.addChild(a),
                a = a.getComponent(cc.AudioSource),
                o.node.runAction(cc.sequence(cc.spawn(cc.scaleTo(.4, .3), cc.moveTo(.4, cc.v2(c, s))), cc.callFunc(function() {
                    this.play()
                }, a), cc.sequence(cc.moveTo(.1, cc.v2(c, s - 6)), cc.moveTo(.1, cc.v2(c, s)))))
            },
            meChip: function(t) {
                var e = null
                  , i = null
                  , n = this.maxBox1_3;
                switch (this.bet.children.forEach(function(i) {
                    i.name == t.cuoc && (e = i)
                }),
                t.box) {
                case "chan":
                    i = this.box_chan,
                    n = this.maxBox1_1;
                    break;
                case "le":
                    i = this.box_le,
                    n = this.maxBox1_1;
                    break;
                case "red3":
                    i = this.box_red3;
                    break;
                case "red4":
                    i = this.box_red4;
                    break;
                case "white3":
                    i = this.box_white3;
                    break;
                case "white4":
                    i = this.box_white4
                }
                var o = e.parent.convertToWorldSpaceAR(e.position);
                o = i.children[1].convertToNodeSpaceAR(o);
                var c = new cc.Node;
                (c = c.addComponent(cc.Sprite)).spriteFrame = this["chip_" + t.cuoc],
                c.node.position = o;
                var s = Math.random() * (n.x + 1) >> 0
                  , a = Math.random() * (n.y + 1) >> 0;
                i.children[1].addChild(c.node);
                var h = cc.instantiate(this.audioSingleChip.node);
                c.node.addChild(h),
                h = h.getComponent(cc.AudioSource),
                c.node.runAction(cc.sequence(cc.spawn(cc.scaleTo(.3, .3), cc.moveTo(.3, cc.v2(s, a))), cc.callFunc(function() {
                    this.play()
                }, h), cc.sequence(cc.moveTo(.1, cc.v2(s, a + 6)), cc.moveTo(.1, cc.v2(s, a)))))
            },
            updateMe: function(t) {
                t.red && this.updateMeRed(t.red),
                t.xu && this.updateMeXu(t.xu)
            },
            updateMeRed: function(t) {
                t.chan > 0 && (this.users.red.chan = t.chan,
                this.red && (this.me_chan.string = r.numberWithCommas(t.chan))),
                t.le > 0 && (this.users.red.le = t.le,
                this.red && (this.me_le.string = r.numberWithCommas(t.le))),
                t.red3 > 0 && (this.users.red.red3 = t.red3,
                this.red && (this.me_red3.string = r.numberWithCommas(t.red3))),
                t.red4 > 0 && (this.users.red.red4 = t.red4,
                this.red && (this.me_red4.string = r.numberWithCommas(t.red4))),
                t.white3 > 0 && (this.users.red.white3 = t.white3,
                this.red && (this.me_white3.string = r.numberWithCommas(t.white3))),
                t.white4 > 0 && (this.users.red.white4 = t.white4,
                this.red && (this.me_white4.string = r.numberWithCommas(t.white4)))
            },
            updateMeXu: function(t) {
                t.chan > 0 && (this.users.xu.chan = t.chan,
                !this.red && (this.me_chan.string = r.numberWithCommas(t.chan))),
                t.le > 0 && (this.users.xu.le = t.le,
                !this.red && (this.me_le.string = r.numberWithCommas(t.le))),
                t.red3 > 0 && (this.users.xu.red3 = t.red3,
                !this.red && (this.me_red3.string = r.numberWithCommas(t.red3))),
                t.red4 > 0 && (this.users.xu.red4 = t.red4,
                !this.red && (this.me_red4.string = r.numberWithCommas(t.red4))),
                t.white3 > 0 && (this.users.xu.white3 = t.white3,
                !this.red && (this.me_white3.string = r.numberWithCommas(t.white3))),
                t.white4 > 0 && (this.users.xu.white4 = t.white4,
                !this.red && (this.me_white4.string = r.numberWithCommas(t.white4)))
            },
            updateClient: function(t) {
                t.red && this.updateClientRed(t.red),
                t.xu && this.updateClientXu(t.xu)
            },
            updateClientRed: function(t) {
                t.chan > 0 && (this.clients.red.chan = t.chan,
                this.red && (this.total_chan.string = r.numberWithCommas(t.chan))),
                t.le > 0 && (this.clients.red.le = t.le,
                this.red && (this.total_le.string = r.numberWithCommas(t.le))),
                t.red3 > 0 && (this.clients.red.red3 = t.red3,
                this.red && (this.total_red3.string = r.numberWithCommas(t.red3))),
                t.red4 > 0 && (this.clients.red.red4 = t.red4,
                this.red && (this.total_red4.string = r.numberWithCommas(t.red4))),
                t.white3 > 0 && (this.clients.red.white3 = t.white3,
                this.red && (this.total_white3.string = r.numberWithCommas(t.white3))),
                t.white4 > 0 && (this.clients.red.white4 = t.white4,
                this.red && (this.total_white4.string = r.numberWithCommas(t.white4)))
            },
            updateClientXu: function(t) {
                t.chan > 0 && (this.clients.xu.chan = t.chan,
                !this.red && (this.total_chan.string = r.numberWithCommas(t.chan))),
                t.le > 0 && (this.clients.xu.le = t.le,
                !this.red && (this.total_le.string = r.numberWithCommas(t.le))),
                t.red3 > 0 && (this.clients.xu.red3 = t.red3,
                !this.red && (this.total_red3.string = r.numberWithCommas(t.red3))),
                t.red4 > 0 && (this.clients.xu.red4 = t.red4,
                !this.red && (this.total_red4.string = r.numberWithCommas(t.red4))),
                t.white3 > 0 && (this.clients.xu.white3 = t.white3,
                !this.red && (this.total_white3.string = r.numberWithCommas(t.white3))),
                t.white4 > 0 && (this.clients.xu.white4 = t.white4,
                !this.red && (this.total_white4.string = r.numberWithCommas(t.white4)))
            },
            updateMeCoint: function() {
                this.red ? (this.me_chan.string = this.users.red.chan > 0 ? r.numberWithCommas(this.users.red.chan) : "",
                this.me_le.string = this.users.red.le > 0 ? r.numberWithCommas(this.users.red.le) : "",
                this.me_red3.string = this.users.red.red3 > 0 ? r.numberWithCommas(this.users.red.red3) : "",
                this.me_red4.string = this.users.red.red4 > 0 ? r.numberWithCommas(this.users.red.red4) : "",
                this.me_white3.string = this.users.red.white3 > 0 ? r.numberWithCommas(this.users.red.white3) : "",
                this.me_white4.string = this.users.red.white4 > 0 ? r.numberWithCommas(this.users.red.white4) : "",
                this.total_chan.string = this.clients.red.chan > 0 ? r.numberWithCommas(this.clients.red.chan) : "",
                this.total_le.string = this.clients.red.le > 0 ? r.numberWithCommas(this.clients.red.le) : "",
                this.total_red3.string = this.clients.red.red3 > 0 ? r.numberWithCommas(this.clients.red.red3) : "",
                this.total_red4.string = this.clients.red.red4 > 0 ? r.numberWithCommas(this.clients.red.red4) : "",
                this.total_white3.string = this.clients.red.white3 > 0 ? r.numberWithCommas(this.clients.red.white3) : "",
                this.total_white4.string = this.clients.red.white4 > 0 ? r.numberWithCommas(this.clients.red.white4) : "") : (this.me_chan.string = this.users.xu.chan > 0 ? r.numberWithCommas(this.users.xu.chan) : "",
                this.me_le.string = this.users.xu.le > 0 ? r.numberWithCommas(this.users.xu.le) : "",
                this.me_red3.string = this.users.xu.red3 > 0 ? r.numberWithCommas(this.users.xu.red3) : "",
                this.me_red4.string = this.users.xu.red4 > 0 ? r.numberWithCommas(this.users.xu.red4) : "",
                this.me_white3.string = this.users.xu.white3 > 0 ? r.numberWithCommas(this.users.xu.white3) : "",
                this.me_white4.string = this.users.xu.white4 > 0 ? r.numberWithCommas(this.users.xu.white4) : "",
                this.total_chan.string = this.clients.xu.chan > 0 ? r.numberWithCommas(this.clients.xu.chan) : "",
                this.total_le.string = this.clients.xu.le > 0 ? r.numberWithCommas(this.clients.xu.le) : "",
                this.total_red3.string = this.clients.xu.red3 > 0 ? r.numberWithCommas(this.clients.xu.red3) : "",
                this.total_red4.string = this.clients.xu.red4 > 0 ? r.numberWithCommas(this.clients.xu.red4) : "",
                this.total_white3.string = this.clients.xu.white3 > 0 ? r.numberWithCommas(this.clients.xu.white3) : "",
                this.total_white4.string = this.clients.xu.white4 > 0 ? r.numberWithCommas(this.clients.xu.white4) : "")
            },
            status: function(t) {
                setTimeout(function() {
                    var e = new cc.Node;
                    if (e.addComponent(cc.Label),
                    (e = e.getComponent(cc.Label)).string = (t.win ? "+" : "-") + r.numberWithCommas(t.bet),
                    e.font = t.win ? cc.RedT.util.fontCong : cc.RedT.util.fontTru,
                    e.lineHeight = 130,
                    e.fontSize = 25,
                    e.node.position = cc.v2(0, 90),
                    this.miniNotice.addChild(e.node),
                    e.node.runAction(cc.sequence(cc.moveTo(4, cc.v2(0, 200)), cc.callFunc(function() {
                        this.node.destroy()
                    }, e))),
                    t.win && cc.RedT.send({
                        user: {
                            updateCoint: !0
                        }
                    }),
                    void 0 !== t.thuong && t.thuong > 0) {
                        var i = new cc.Node;
                        i.addComponent(cc.Label),
                        (i = i.getComponent(cc.Label)).string = "+" + r.numberWithCommas(t.thuong),
                        i.font = cc.RedT.util.fontEffect,
                        i.lineHeight = 90,
                        i.fontSize = 14,
                        this.miniNotice.addChild(i.node),
                        i.node.runAction(cc.sequence(cc.moveTo(4, cc.v2(0, 100)), cc.callFunc(function() {
                            this.node.destroy()
                        }, i)))
                    }
                }
                .bind(this), 4e3)
            }
        }),
        cc._RF.pop()
    }
    , {
        Helper: "Helper",
        Notice: "Notice",
        XocXoc_dialog: "XocXoc_dialog"
    }],
    Zeus_bonus_item: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "eb2a0irwWFJL6cdSNcodBRb", "Zeus_bonus_item"),
        cc.Class({
            extends: cc.Component,
            properties: {
                open: cc.Node,
                close: cc.Node,
                text: cc.Label
            }
        }),
        cc._RF.pop()
    }
    , {}],
    Zeus_dialog: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "e6038C2wsxJW7aH8d1vsUiK", "Zeus_dialog");
        var n = t("Zeus_history")
          , o = t("Zeus_top");
        cc.Class({
            extends: cc.Component,
            properties: {
                history: n,
                top: o,
                help: cc.Node
            },
            init: function() {
                this.actionShow = cc.spawn(cc.scaleTo(.5, 1).easing(cc.easeBackOut(2.5)), cc.fadeTo(.5, 255)),
                this.objShow = null,
                this.objTmp = null
            },
            onClickBack: function() {
                cc.RedT.audio.playUnClick(),
                this.onBack()
            },
            onBack: function() {
                null != this.objShow ? void 0 == this.objShow.previous || null == this.objShow.previous ? (this.objShow.active = !1,
                this.node.active = !1,
                this.objShow = null) : (this.objTmp = this.objShow,
                this.objShow = this.objShow.previous,
                this.objTmp.previous = null,
                this.objTmp.active = !1,
                this.objShow.active = !0,
                this.objTmp = null) : this.node.active = !1
            },
            onClosePrevious: function(t) {
                void 0 !== t.previous && null !== t.previous && (this.onClosePrevious(t.previous),
                delete t.previous),
                t.active = !1
            },
            onCloseDialog: function() {
                null != this.objShow ? void 0 == this.objShow.previous || null == this.objShow.previous ? (this.objShow.active = this.node.active = !1,
                this.objShow = null) : (this.onClosePrevious(this.objShow.previous),
                this.objShow.active = this.node.active = !1,
                delete this.objShow.previous,
                this.objShow = null) : this.node.active = !1
            },
            resetSizeDialog: function(t) {
                t.stopAllActions(),
                t.scale = .5,
                t.opacity = 0
            },
            showHistory: function() {
                this.node.active = this.history.node.active = !0,
                this.objShow = this.history.node
            },
            showTop: function() {
                this.node.active = this.top.node.active = !0,
                this.objShow = this.top.node
            },
            showHelp: function() {
                this.node.active = this.help.active = !0,
                this.objShow = this.help
            }
        }),
        cc._RF.pop()
    }
    , {
        Zeus_history: "Zeus_history",
        Zeus_top: "Zeus_top"
    }],
    Zeus_history: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "341aezoH1lK1IIq/VUivU/o", "Zeus_history");
        var n = t("Helper");
        cc.Class({
            extends: cc.Component,
            properties: {
                page: cc.Prefab,
                content: cc.Node,
                cointRed: cc.Node,
                cointXu: cc.Node,
                red: !0
            },
            onLoad: function() {
                var t = this
                  , e = cc.instantiate(this.page);
                e.y = -232,
                this.node.addChild(e),
                this.page = e.getComponent("Pagination"),
                Promise.all(this.content.children.map(function(t) {
                    return t.getComponent("VQRed_history_item")
                })).then(function(e) {
                    t.content = e
                }),
                this.page.init(this)
            },
            onEnable: function() {
                this.get_data()
            },
            get_data: function() {
                var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
                cc.RedT.send({
                    g: {
                        zeus: {
                            log: {
                                red: this.red,
                                page: t
                            }
                        }
                    }
                })
            },
            changerCoint: function() {
                this.red = !this.red,
                this.cointRed.active = !this.cointRed.active,
                this.cointXu.active = !this.cointXu.active,
                this.get_data()
            },
            onData: function(t) {
                this.page.onSet(t.page, t.kmess, t.total),
                Promise.all(this.content.map(function(e, i) {
                    var o = t.data[i];
                    void 0 !== o ? (e.node.active = !0,
                    e.time.string = n.getStringDateByTime(o.time),
                    e.phien.string = o.id,
                    e.cuoc.string = n.numberWithCommas(o.bet),
                    e.win.string = o.line + " D\xf2ng",
                    e.line.string = n.numberWithCommas(o.win)) : e.node.active = !1
                }))
            }
        }),
        cc._RF.pop()
    }
    , {
        Helper: "Helper"
    }],
    Zeus_iline: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "f316ePvUxJIaKcH9dMK775a", "Zeus_iline"),
        cc.Class({
            extends: cc.Component,
            properties: {
                line: cc.Node,
                ef: !1
            },
            onEnable: function() {
                this.node.on(cc.Node.EventType.MOUSE_ENTER, this.onShow, this),
                this.node.on(cc.Node.EventType.MOUSE_LEAVE, this.onHidden, this)
            },
            onDisable: function() {
                this.node.off(cc.Node.EventType.MOUSE_ENTER, this.onShow, this),
                this.node.off(cc.Node.EventType.MOUSE_LEAVE, this.onHidden, this)
            },
            onShow: function() {
                this.line.active = !0
            },
            onHidden: function() {
                !this.ef && (this.line.active = !1)
            }
        }),
        cc._RF.pop()
    }
    , {}],
    Zeus_item: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "69bb4kwhbFJAopemQVH6x0A", "Zeus_item"),
        cc.Class({
            extends: cc.Component,
            properties: {
                icons: {
                    default: [],
                    type: cc.Prefab
                }
            },
            init: function(t) {
                this.RedT = t
            },
            random: function() {
                var t = 11 * Math.random() >> 0;
                return this.setIcon(t),
                t
            },
            setIcon: function(t) {
                var e = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                this.node.removeAllChildren();
                var i = cc.instantiate(this.icons[t]);
                i.setScale(cc.v2(.9, .9)),
                this.node.addChild(i),
                e && (this.data = t)
            }
        }),
        cc._RF.pop()
    }
    , {}],
    Zeus_lines: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "14126PW9jxD15WpChakSO7E", "Zeus_lines");
        var n = t("Helper");
        cc.Class({
            extends: cc.Component,
            properties: {
                lines: cc.Node,
                mainLines: cc.Node
            },
            init: function(t) {
                var e = this;
                this.RedT = t;
                Promise.all(this.mainLines.children.map(function(t) {
                    return t.getComponent("Zeus_iline")
                })).then(function(t) {
                    e.mainLines = t
                }),
                this.selectAll(null, "1")
            },
            onOpen: function() {
                this.node.active = !0
            },
            onClose: function() {
                this.RedT.playClick(),
                this.node.active && this.data.length < 1 ? this.RedT.notice.show({
                    title: "C\u1ea2NH B\xc1O",
                    text: "Ch\u1ecdn \xedt nh\u1ea5t 1 d\xf2ng"
                }) : this.node.active = !1
            },
            select: function(t) {
                this.RedT.playClick();
                var e = t.target;
                e.color._val != cc.Color.WHITE._val ? e.color = cc.Color.WHITE : e.color = e.color.fromHEX("#8A8A8A"),
                this.check()
            },
            check: function() {
                var t = this;
                Promise.all(this.lines.children.map(function(t, e) {
                    return t.color._val == cc.Color.WHITE._val ? e + 1 : void 0
                })).then(function(e) {
                    Promise.all(e.filter(function(t) {
                        return void 0 !== t
                    })).then(function(e) {
                        t.data = e,
                        t.RedT.labelLine.string = e.length,
                        t.RedT.tong.string = n.numberWithCommas(e.length * n.getOnlyNumberInString(t.RedT.bet.string))
                    })
                })
            },
            selectChan: function() {
                var t = this;
                Promise.all(this.lines.children.map(function(t, e) {
                    var i = e + 1;
                    if (!(i % 2))
                        return t.color = cc.Color.WHITE,
                        i;
                    t.color = t.color.fromHEX("#8A8A8A")
                })).then(function(e) {
                    Promise.all(e.filter(function(t) {
                        return void 0 !== t
                    })).then(function(e) {
                        t.data = e,
                        t.RedT.labelLine.string = e.length,
                        t.RedT.tong.string = n.numberWithCommas(e.length * n.getOnlyNumberInString(t.RedT.bet.string))
                    })
                })
            },
            selectLe: function() {
                var t = this;
                Promise.all(this.lines.children.map(function(t, e) {
                    var i = e + 1;
                    if (i % 2)
                        return t.color = cc.Color.WHITE,
                        i;
                    t.color = t.color.fromHEX("#8A8A8A")
                })).then(function(e) {
                    Promise.all(e.filter(function(t) {
                        return void 0 !== t
                    })).then(function(e) {
                        t.data = e,
                        t.RedT.labelLine.string = e.length,
                        t.RedT.tong.string = n.numberWithCommas(e.length * n.getOnlyNumberInString(t.RedT.bet.string))
                    })
                })
            },
            selectAll: function(t, e) {
                var i = this;
                Promise.all(this.lines.children.map(function(t, i) {
                    var n = "1" == e;
                    return t.color = n ? cc.Color.WHITE : t.color.fromHEX("#8A8A8A"),
                    n ? i + 1 : void 0
                })).then(function(t) {
                    Promise.all(t.filter(function(t, e) {
                        return void 0 !== t
                    })).then(function(t) {
                        i.data = t,
                        i.RedT.labelLine.string = t.length,
                        i.RedT.tong.string = n.numberWithCommas(t.length * n.getOnlyNumberInString(i.RedT.bet.string))
                    })
                })
            }
        }),
        cc._RF.pop()
    }
    , {
        Helper: "Helper"
    }],
    Zeus_playBonus: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "2f66d/4hnFBH52OMOITl7hl", "Zeus_playBonus");
        var n = t("Helper");
        cc.Class({
            extends: cc.Component,
            properties: {
                numberBonus: cc.Label,
                listBox: cc.Node,
                notice: cc.Node,
                numberWin: cc.Label,
                icons: {
                    default: [],
                    type: cc.SpriteFrame
                }
            },
            init: function(t) {
                var e = this;
                this.RedT = t,
                Promise.all(this.listBox.children.map(function(t) {
                    return t.getComponent("Zeus_bonus_item")
                })).then(function(t) {
                    e.listBox = t
                })
            },
            onPlay: function(t) {
                this.reset(),
                this.node.active = !0,
                this.numberBonus.string = t
            },
            onClickBox: function(t) {
                this.numberBonus.string && (this.RedT.playClick(),
                this.onSend(t.target.name))
            },
            closeNotice: function() {
                this.notice.active = this.node.active = !1,
                this.RedT.hieuUng()
            },
            onData: function(t) {
                if (void 0 !== t.box) {
                    var e = this.listBox[t.box];
                    e.open.active = !0,
                    e.close.active = !1,
                    e.text.string = n.numberWithCommas(t.bet),
                    this.numberBonus.string = t.bonus,
                    this.scheduleOnce(function() {
                        e.open.active = !1
                    }, 1.5)
                }
                void 0 !== t.win && (this.notice.active = !0,
                this.numberWin.string = n.numberWithCommas(t.win),
                this.RedT.vuathang.string = n.numberWithCommas(1 * n.getOnlyNumberInString(this.RedT.vuathang.string) + t.win))
            },
            onSend: function(t) {
                cc.RedT.send({
                    g: {
                        zeus: {
                            bonus: {
                                box: t
                            }
                        }
                    }
                })
            },
            reset: function() {
                Promise.all(this.listBox.map(function(t) {
                    t.open.active = !1,
                    t.close.active = !0,
                    t.text.string = ""
                }))
            }
        }),
        cc._RF.pop()
    }
    , {
        Helper: "Helper"
    }],
    Zeus_reel: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "cfbabmLtKlEpIH6Z4SOgJ9w", "Zeus_reel"),
        cc.Class({
            extends: cc.Component,
            init: function(t) {
                var e = this;
                this.RedT = t,
                this.icons = [];
                var i = this
                  , n = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
                Promise.all(n.map(function(t, e) {
                    var o = cc.instantiate(i.RedT.icon);
                    return i.node.addChild(o),
                    (o = o.getComponent("Zeus_item")).init(i.RedT),
                    e > 2 && e < n.length - 3 && o.random(),
                    o
                })).then(function(t) {
                    e.icons = t,
                    e.icons[e.icons.length - 1].setIcon(e.icons[4].random()),
                    e.icons[e.icons.length - 2].setIcon(e.icons[3].random()),
                    e.icons[e.icons.length - 3].setIcon(e.icons[2].random()),
                    e.icons[e.icons.length - 4].setIcon(e.icons[1].random()),
                    e.icons[e.icons.length - 5].setIcon(e.icons[0].random())
                })
            },
            spin: function(t, e) {
                this.node.stopAllActions();
                var i = cc.moveTo(e, cc.v2(this.node.x, -(this.node.height - 396))).easing(cc.easeInOut(3))
                  , n = cc.callFunc(function() {
                    0 === t && this.RedT.copy(),
                    this.node.y = 0
                }, this);
                if (4 === t) {
                    var o = cc.callFunc(function() {
                        this.RedT.EF_vuathang(),
                        this.node.y = 0,
                        this.RedT.random(),
                        this.RedT.hieuUng()
                    }, this);
                    this.node.runAction(cc.sequence(cc.delayTime(.1 * t), i, o))
                } else
                    this.node.runAction(cc.sequence(cc.delayTime(.1 * t), i, n))
            },
            stop: function() {
                this.node.stopAllActions(),
                this.RedT.copy(),
                this.node.y = 0
            }
        }),
        cc._RF.pop()
    }
    , {}],
    Zeus_top: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "16e083VlxRHlYpusln5jRrS", "Zeus_top");
        var n = t("Helper");
        cc.Class({
            extends: cc.Component,
            properties: {
                item: cc.Prefab,
                content: cc.Node,
                cointRed: cc.Node,
                cointXu: cc.Node,
                red: !0
            },
            onEnable: function() {
                this.get_data()
            },
            get_data: function() {
                arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                cc.RedT.send({
                    g: {
                        zeus: {
                            top: this.red
                        }
                    }
                })
            },
            changerCoint: function() {
                this.red = !this.red,
                this.cointRed.active = !this.cointRed.active,
                this.cointXu.active = !this.cointXu.active,
                this.get_data()
            },
            onData: function(t) {
                this.content.removeAllChildren();
                var e = this;
                Promise.all(t.map(function(t, i) {
                    var o = cc.instantiate(e.item)
                      , c = o.getComponent("VQRed_history_item");
                    c.time.string = n.getStringDateByTime(t.time),
                    c.phien.string = t.name,
                    c.cuoc.string = n.numberWithCommas(t.bet),
                    c.line.string = n.numberWithCommas(t.win),
                    c.win.string = 2 == t.type ? "N\u1ed5 H\u0169" : "Th\u1eafng l\u1edbn",
                    o.children[0].active = !(1 & i),
                    e.content.addChild(o)
                }))
            }
        }),
        cc._RF.pop()
    }
    , {
        Helper: "Helper"
    }],
    Zeus: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "9e5a3gmlfZAEZBJ1mCqGYsC", "Zeus");
        var n = t("Helper")
          , o = t("Zeus_reel")
          , c = t("Zeus_lines")
          , s = t("Zeus_playBonus")
          , a = t("Notice")
          , h = t("Zeus_dialog");
        cc.Class({
            extends: cc.Component,
            properties: {
                gameBonus: s,
                audioBG: cc.AudioSource,
                audioClickSpin: {
                    default: null,
                    type: cc.AudioClip
                },
                audioClick: {
                    default: null,
                    type: cc.AudioClip
                },
                audioWin: {
                    default: null,
                    type: cc.AudioClip
                },
                audioBigWin: {
                    default: null,
                    type: cc.AudioClip
                },
                audioJackpot: {
                    default: null,
                    type: cc.AudioClip
                },
                redhat: cc.Node,
                reels: {
                    default: [],
                    type: o
                },
                icon: cc.Prefab,
                icons: {
                    default: [],
                    type: cc.SpriteFrame
                },
                betString: {
                    default: [],
                    type: cc.String
                },
                audioIcons: {
                    default: [],
                    type: cc.SpriteFrame
                },
                audioIcon: cc.Sprite,
                nodeRed: cc.Node,
                nodeXu: cc.Node,
                nodeNotice: cc.Node,
                prefabNotice: cc.Prefab,
                MiniPanel: cc.Prefab,
                loading: cc.Node,
                notice: a,
                dialog: h,
                Line: c,
                hu: cc.Label,
                taikhoan: cc.Label,
                tong: cc.Label,
                vuathang: cc.Label,
                labelLine: cc.Label,
                bet: cc.Label,
                freeLabel: cc.Label,
                phien: cc.Label,
                BigWin: cc.Animation,
                BigWin_Label: cc.Label,
                NoHu_close: cc.Node,
                NoHu: cc.Animation,
                NoHu_Label: cc.Label,
                EF_Bonus: cc.Animation,
                EF_Free: cc.Animation,
                buttonCoint: cc.Node,
                buttonLine: cc.Node,
                buttonSpin: cc.Node,
                buttonSpinSpeed: cc.Node,
                buttonBet: cc.Node,
                buttonAuto: cc.Node,
                Game: cc.Node,
                ChonCuoc: cc.Node,
                hu100: cc.Label,
                hu1000: cc.Label,
                hu10000: cc.Label,
                isSpeed: !1,
                isForceSpeed: !1,
                isAuto: !1,
                isSpin: !1,
                isFreeSpin: !1,
                red: !0,
                betSelect: 0
            },
            onLoad: function() {
                cc.RedT.inGame = this;
                var t = cc.instantiate(this.MiniPanel);
                cc.RedT.MiniPanel = t.getComponent("MiniPanel"),
                this.redhat.insertChild(t);
                var e = this;
                this.Line.init(this),
                this.BigWin.on("finished", this.BigWinFinish, this),
                this.BigWin.on("play", this.BigWinPlay, this),
                this.EF_Free.on("finished", this.EF_FreeFinish, this),
                this.NoHu.on("play", this.NoHuPlay, this),
                this.EF_Bonus.on("finished", this.EF_BonusFinish, this),
                this.gameBonus.init(this),
                this.dialog.init(),
                Promise.all(this.reels.map(function(t) {
                    t.init(e)
                })),
                this.Game.active = !1,
                this.ChonCuoc.active = !0,
                this.onGetAllHu(),
                cc.RedT.send({
                    scene: "zeus"
                }),
                this.taikhoan.string = n.numberWithCommas(cc.RedT.user.red),
                this.speed = 400,
                this.resetSpin(),
                cc.RedT.isSoundBackground() ? (this.playMusic(),
                this.audioIcon.spriteFrame = this.audioIcons[1]) : this.audioIcon.spriteFrame = this.audioIcons[0]
            },
            _playSFX: function(t) {
                cc.RedT.IS_SOUND && cc.audioEngine.playEffect(t, !1)
            },
            playClick: function() {
                this._playSFX(this.audioClick)
            },
            BigWinPlay: function() {
                var t = cc.callFunc(function() {
                    this._playSFX(this.audioBigWin),
                    n.numberTo(this.BigWin_Label, 0, this.H_win, 2e3, !0)
                }, this);
                this.BigWin.node.runAction(cc.sequence(cc.delayTime(.3), t))
            },
            BigWinFinish: function() {
                this.isBigWin = !1,
                this.BigWin.node.active = !1,
                this.BigWin_Label.string = "",
                this.showLineWin(!1),
                this.hieuUng()
            },
            NoHuPlay: function() {
                this.NoHu_Label.string = "";
                var t = cc.callFunc(function() {
                    this._playSFX(this.audioJackpot),
                    n.numberTo(this.NoHu_Label, 0, this.H_win, 2e3, !0)
                }, this);
                this.NoHu.node.runAction(cc.sequence(cc.delayTime(.3), t));
                var e = cc.callFunc(function() {
                    this.NoHu_close.active = !0
                }, this);
                this.NoHu.node.runAction(cc.sequence(cc.delayTime(4), e))
            },
            NoHuFinish: function() {
                this.isNoHu = !1,
                this.isAuto && this.onAuto(),
                this.showLineWin(!1),
                this.hieuUng()
            },
            NoHuClose: function() {
                this.NoHu.node.active = this.NoHu_close.active = !1,
                this.NoHuFinish()
            },
            EF_BonusFinish: function() {
                this.EF_Bonus.node.active = !1,
                this.gameBonus.onPlay(this.isBonus),
                this.isBonus = 0,
                this.showLineWin(!1)
            },
            EF_FreeFinish: function() {
                this.isFree = !1,
                this.EF_Free.node.active = !1,
                this.showLineWin(!1),
                this.hieuUng()
            },
            onData: function(t) {
                void 0 !== t.user && (this.userData(t.user),
                cc.RedT.userData(t.user)),
                void 0 !== t.Zeus && this.Zeus(t.Zeus),
                void 0 !== t.mini && cc.RedT.MiniPanel.onData(t.mini),
                void 0 !== t.TopHu && cc.RedT.MiniPanel.TopHu.onData(t.TopHu),
                void 0 !== t.taixiu && cc.RedT.MiniPanel.TaiXiu.TX_Main.onData(t.taixiu)
            },
            userData: function(t) {
                this.red ? this.taikhoan.string = n.numberWithCommas(t.red) : this.taikhoan.string = n.numberWithCommas(t.xu)
            },
            Zeus: function(t) {
                var e = this;
                void 0 !== t.status && (1 === t.status ? (Promise.all(t.cel.map(function(t, i) {
                    Promise.all(t.map(function(t, n) {
                        e.reels[i].icons[n].setIcon(t, !0)
                    }))
                })),
                this.runReels(this.isSpeed),
                this.H_line_win = t.line_win,
                this.H_win = t.win,
                this.H_free = t.free,
                this.isBonus = t.isBonus,
                this.isNoHu = t.isNoHu,
                this.isBigWin = t.isBigWin,
                this.isFree = t.isFree,
                this.isFreeSpin = !!t.free) : this.resetSpin()),
                t.phien && (this.phien.string = "#" + t.phien),
                t.bonus && this.gameBonus.onData(t.bonus),
                t.log && this.dialog.history.onData(t.log),
                t.top && this.dialog.top.onData(t.top),
                t.notice && this.addNotice(t.notice)
            },
            EF_vuathang: function() {
                this.showLineWin(!0),
                this.vuathang.string = n.numberWithCommas(this.H_win),
                this.buttonSpin.active = !this.H_free,
                this.buttonSpinSpeed.active = !this.H_free,
                this.freeLabel.string = "Free: " + this.H_free,
                this.freeLabel.node.active = !!this.H_free
            },
            onLineWin: function(t) {
                var e = this;
                Promise.all(this.H_line_win.map(function(i) {
                    var n = e.Line.mainLines[i.line - 1];
                    t ? (n.ef = !0,
                    n.onShow()) : (n.ef = !1,
                    n.onHidden())
                }))
            },
            showLineWin: function(t) {
                this.onLineWin(t),
                t || this.isNoHu || this.isBigWin || this.isAuto || this.isFreeSpin || (this.eflineN = 0,
                this.efLineWin())
            },
            efLineWin: function(t) {
                if (this.H_line_win.length) {
                    this.node.stopAllActions();
                    void 0 === this.H_line_win[this.eflineN] && (this.eflineN = 0),
                    this.efOneLineWin(this.eflineN, !0);
                    var e = cc.callFunc(function() {
                        this.efOneLineWin(this.eflineN, !1),
                        this.eflineN += 1,
                        this.efLineWin()
                    }, this);
                    this.node.runAction(cc.sequence(cc.delayTime(1.5), e))
                }
            },
            efOneLineWin: function(t, e) {
                t = this.H_line_win[this.eflineN].line;
                var i = this.Line.mainLines[t - 1];
                e ? (i.ef = !0,
                i.onShow()) : (i.ef = !1,
                i.onHidden())
            },
            hieuUng: function() {
                if (this.isBigWin && !this.isNoHu)
                    this.BigWin.node.active = !0,
                    this.BigWin.play(),
                    this.oldBigWin = !0;
                else if (this.isNoHu)
                    this.NoHu.node.active = !0,
                    this.NoHu.play();
                else if (this.isBonus)
                    this.EF_Bonus.node.active = !0,
                    this.EF_Bonus.play(),
                    cc.RedT.audio.playEf("bonus");
                else if (this.isFree)
                    this.EF_Free.node.active = !0,
                    this.EF_Free.play();
                else if (this.H_win > 0) {
                    var t = new cc.Node;
                    t.addComponent(cc.Label),
                    (t = t.getComponent(cc.Label)).string = "+" + n.numberWithCommas(this.H_win),
                    t.font = cc.RedT.util.fontCong,
                    t.lineHeight = 130,
                    t.fontSize = 25,
                    t.node.position = cc.v2(0, 21),
                    this.nodeNotice.addChild(t.node),
                    !this.oldBigWin && this._playSFX(this.audioWin),
                    t.node.runAction(cc.sequence(cc.moveTo(1.2, cc.v2(0, 105)), cc.callFunc(function() {
                        this.speed = 0,
                        t.node.destroy(),
                        this.hieuUng(),
                        this.showLineWin(!1)
                    }, this))),
                    this.H_win = 0,
                    this.oldBigWin = !1
                } else
                    this.isAuto || this.isFreeSpin ? this.timeOut = setTimeout(function() {
                        this.onAutoSpin(),
                        this.speed = 400
                    }
                    .bind(this), this.speed) : this.resetSpin()
            },
            onChangerBet: function(t, e) {
                this._playSFX(this.audioClick),
                this.betSelect++,
                this.betSelect > 2 && (this.betSelect = 0),
                this.bet.string = e,
                this.tong.string = n.numberWithCommas(this.Line.data.length * n.getOnlyNumberInString(this.bet.string)),
                this.Game.active = !0,
                this.ChonCuoc.active = !1,
                this.resetSpin(),
                this.onGetHu()
            },
            onSelectBet: function() {
                this.Game.active = !1,
                this.ChonCuoc.active = !0,
                this.onGetAllHu(),
                this.onGetHu()
            },
            changerCoint: function() {
                this.red = !this.red,
                this.nodeRed.active = !this.nodeRed.active,
                this.nodeXu.active = !this.nodeXu.active,
                this.userData(cc.RedT.user),
                this.onGetHu()
            },
            onClickAuto: function() {
                this._playSFX(this.audioClick),
                this.onAuto()
            },
            onAuto: function() {
                this.isAuto = !this.isAuto,
                this.isAuto ? this.buttonAuto.color = cc.Color.WHITE : this.buttonAuto.color = this.buttonAuto.color.fromHEX("#8A8A8A")
            },
            onClickSpin: function() {
                this.isSpeed = !1,
                this.onSpin()
            },
            onClickSpinSpeed: function() {
                this.isSpeed = !0,
                this.isAuto && (this.isForceSpeed = !0),
                this.onSpin()
            },
            onAutoSpin: function() {
                this._playSFX(this.audioClickSpin),
                this.onGetSpin()
            },
            onSpin: function() {
                this.Line.data.length < 1 ? this.addNotice("Ch\u1ecdn \xedt nh\u1ea5t 1 d\xf2ng") : this.isSpin || (this._playSFX(this.audioClickSpin),
                this.node.stopAllActions(),
                void 0 !== this.eflineN && void 0 !== this.H_line_win && this.H_line_win.length && this.efOneLineWin(this.eflineN, !1),
                this.eflineO = this.eflineN = 0,
                this.isSpin = !0,
                this.setSpin(),
                this.onGetSpin())
            },
            setSpin: function() {
                this.buttonLine.pauseSystemEvents(),
                this.buttonSpin.pauseSystemEvents(),
                this.buttonSpinSpeed.pauseSystemEvents(),
                this.buttonCoint.pauseSystemEvents(),
                this.buttonBet.pauseSystemEvents()
            },
            resetSpin: function() {
                this.isAuto && this.onAuto(),
                this.isSpin = !1,
                this.isForceSpeed = !1,
                this.buttonLine.resumeSystemEvents(),
                this.buttonSpin.resumeSystemEvents(),
                this.buttonSpinSpeed.resumeSystemEvents(),
                this.buttonCoint.resumeSystemEvents(),
                this.buttonBet.resumeSystemEvents()
            },
            runReels: function(t) {
                var e = this;
                Promise.all(this.reels.map(function(i, n) {
                    t || e.isForceSpeed ? i.spin(n, .25) : i.spin(n, 1)
                })),
                this.isSpeed = !1
            },
            copy: function() {
                Promise.all(this.reels.map(function(t) {
                    t.icons[t.icons.length - 1].setIcon(t.icons[2].data),
                    t.icons[t.icons.length - 2].setIcon(t.icons[1].data),
                    t.icons[t.icons.length - 3].setIcon(t.icons[0].data)
                }))
            },
            random: function() {
                Promise.all(this.reels.map(function(t) {
                    Promise.all(t.icons.map(function(e, i) {
                        i > 2 && i < t.icons.length - 3 && e.random()
                    }))
                }))
            },
            onGetSpin: function() {
                cc.RedT.send({
                    g: {
                        zeus: {
                            spin: {
                                cuoc: n.getOnlyNumberInString(this.bet.string),
                                red: this.red,
                                line: this.Line.data
                            }
                        }
                    }
                })
            },
            addNotice: function(t) {
                var e = cc.instantiate(this.prefabNotice);
                e.getComponent("mini_warning").text.string = t,
                this.nodeNotice.addChild(e)
            },
            backGame: function() {
                this.loading.active = !0,
                void 0 !== this.timeOut && clearTimeout(this.timeOut),
                cc.director.loadScene("MainGame")
            },
            signOut: function() {
                cc.director.loadScene("MainGame", function() {
                    cc.RedT.inGame.signOut()
                })
            },
            onGetHu: function() {
                var t = this;
                if (void 0 !== cc.RedT.setting.topHu.data) {
                    var e = this
                      , i = n.getOnlyNumberInString(e.bet.string);
                    Promise.all(cc.RedT.setting.topHu.data.zeus.filter(function(t) {
                        return t.type == i && t.red == e.red
                    })).then(function(e) {
                        var i = n.getOnlyNumberInString(t.hu.string)
                          , o = e[0].bet;
                        i - o != 0 && n.numberTo(t.hu, i, o, 2e3, !0)
                    })
                }
            },
            onGetAllHu: function() {
                var t = this;
                if (void 0 !== cc.RedT.setting.topHu.data) {
                    n.getOnlyNumberInString(this.bet.string);
                    Promise.all(cc.RedT.setting.topHu.data.zeus.filter(function(t) {
                        return 1 == t.red
                    })).then(function(e) {
                        var i = e.filter(function(t) {
                            return 100 == t.type
                        })
                          , o = e.filter(function(t) {
                            return 1e3 == t.type
                        })
                          , c = e.filter(function(t) {
                            return 1e4 == t.type
                        })
                          , s = n.getOnlyNumberInString(t.hu100.string)
                          , a = n.getOnlyNumberInString(t.hu1000.string)
                          , h = n.getOnlyNumberInString(t.hu10000.string);
                        s - i[0].bet != 0 && n.numberTo(t.hu100, n.getOnlyNumberInString(t.hu100.string), i[0].bet, 4900, !0),
                        a - o[0].bet != 0 && n.numberTo(t.hu1000, n.getOnlyNumberInString(t.hu1000.string), o[0].bet, 4900, !0),
                        h - c[0].bet != 0 && n.numberTo(t.hu10000, n.getOnlyNumberInString(t.hu10000.string), c[0].bet, 4900, !0)
                    })
                }
            },
            playMusic: function() {
                this.audioBG.play()
            },
            pauseMusic: function() {
                this.audioBG.pause()
            },
            onSetAudio: function() {
                cc.RedT.isSoundBackground() ? (cc.RedT.setSoundBackground(!1),
                this.pauseMusic(),
                cc.RedT.IS_SOUND = !1,
                cc.RedT.setSoundGame(!1),
                this.audioIcon.spriteFrame = this.audioIcons[0]) : (cc.RedT.setSoundBackground(!0),
                this.playMusic(),
                cc.RedT.IS_SOUND = !0,
                cc.RedT.setSoundGame(!0),
                this.audioIcon.spriteFrame = this.audioIcons[1])
            }
        }),
        cc._RF.pop()
    }
    , {
        Helper: "Helper",
        Notice: "Notice",
        Zeus_dialog: "Zeus_dialog",
        Zeus_lines: "Zeus_lines",
        Zeus_playBonus: "Zeus_playBonus",
        Zeus_reel: "Zeus_reel"
    }],
    bankNap: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "72fdbys1l5HW7J4wCB8Lxax", "bankNap");
        var n = t("BrowserUtil")
          , o = t("Helper");
        cc.Class({
            extends: cc.Component,
            properties: {
                labelBank: cc.Label,
                labelNumber: cc.Label,
                labelName: cc.Label,
                labelBranch: cc.Label,
                labelUID: cc.Label,
                moreBank: cc.Node,
                scrollviewBank: {
                    default: null,
                    type: cc.ScrollView
                },
                prefab: {
                    default: null,
                    type: cc.Prefab
                },
                isLoad: !1,
                moreHinhThuc: cc.Node,
                bodyNap: cc.Node,
                labelHinhthuc: cc.Label,
                inputTien: cc.EditBox,
                inputName: cc.EditBox,
                inputKhop: cc.EditBox,
                inputSTK: cc.EditBox,
                inputNameGo: cc.EditBox,
                hinhThuc: ""
            },
            onLoad: function() {
                this.isLoad || cc.RedT.send({
                    shop: {
                        bank: {
                            list: !0
                        }
                    }
                });
                var t = this;
                this.editboxs = [this.inputTien, this.inputName],
                this.keyHandle = function(e) {
                    return e.keyCode === cc.macro.KEY.tab ? (t.isTop() && t.changeNextFocusEditBox(),
                    e.preventDefault && e.preventDefault(),
                    !1) : e.keyCode === cc.macro.KEY.enter ? (n.focusGame(),
                    t.onNapClick(),
                    e.preventDefault && e.preventDefault(),
                    !1) : void 0
                }
            },
            onEnable: function() {
                this.labelUID.string = cc.RedT.user.UID,
                cc.sys.isBrowser && this.addEvent()
            },
            onDisable: function() {
                this.moreBank.active = this.moreHinhThuc.active = !1,
                cc.sys.isBrowser && this.removeEvent(),
                this.clean()
            },
            addEvent: function() {
                for (var t in cc.systemEvent.on(cc.SystemEvent.EventType.KEY_DOWN, this.onKeyDown, this),
                this.editboxs)
                    n.getHTMLElementByEditBox(this.editboxs[t]).addEventListener("keydown", this.keyHandle, !1)
            },
            removeEvent: function() {
                for (var t in this.editboxs)
                    n.getHTMLElementByEditBox(this.editboxs[t]).removeEventListener("keydown", this.keyHandle, !1);
                cc.systemEvent.off(cc.SystemEvent.EventType.KEY_DOWN, this.onKeyDown, this)
            },
            onKeyDown: function(t) {
                switch (t.keyCode) {
                case cc.macro.KEY.tab:
                    this.isTop() && this.changeNextFocusEditBox();
                    break;
                case cc.macro.KEY.enter:
                    this.isTop() && this.onNapClick()
                }
            },
            changeNextFocusEditBox: function() {
                for (var t = !1, e = 0, i = this.editboxs.length; e < i; e++)
                    if (n.checkEditBoxFocus(this.editboxs[e])) {
                        n.focusEditBox(this.editboxs[e]),
                        t = !0;
                        break
                    }
                !t && 0 < this.editboxs.length && n.focusEditBox(this.editboxs[0])
            },
            isTop: function() {
                return !cc.RedT.inGame.notice.node.active && !cc.RedT.inGame.loading.active
            },
            clean: function() {
                this.inputTien.string = this.inputName.string = this.inputSTK.string = this.inputKhop.string = this.inputNameGo.string = ""
            },
            toggleMoreBank: function() {
                this.moreBank.active = !this.moreBank.active
            },
            toggleHinhThuc: function() {
                this.moreHinhThuc.active = !this.moreHinhThuc.active
            },
            onData: function(t) {
                var e = this;
                this.isLoad = !0;
                var i = this;
                t.length > 0 && Promise.all(t.map(function(t, e) {
                    var n = cc.instantiate(i.prefab)
                      , o = n.getComponent("NapRed_itemOne");
                    return o.init(i, "i_arg", "labelBank"),
                    o.text.string = t.bank,
                    i.scrollviewBank.content.addChild(n),
                    o.data = t,
                    o
                })).then(function(t) {
                    e.i_arg = t
                })
            },
            backT: function(t) {
                this.labelNumber.string = t.number,
                this.labelName.string = t.name,
                this.labelBranch.string = t.branch
            },
            hinhThucSelect: function(t, e) {
                switch (this.hinhThuc = e,
                t.target.parent.children.forEach(function(t) {
                    t.name === e ? (t.children[0].active = !0,
                    this.labelHinhthuc.string = t.children[1].getComponent(cc.Label).string) : t.children[0].active = !1,
                    this.moreHinhThuc.active = !1
                }
                .bind(this)),
                e) {
                case "1":
                    this.bodyNap.children[0].active = !0,
                    this.bodyNap.children[1].active = !1,
                    this.bodyNap.children[2].active = !1;
                    break;
                case "2":
                    this.bodyNap.children[0].active = !1,
                    this.bodyNap.children[1].active = !0,
                    this.bodyNap.children[2].active = !1;
                    break;
                case "3":
                    this.bodyNap.children[0].active = !1,
                    this.bodyNap.children[1].active = !1,
                    this.bodyNap.children[2].active = !0
                }
            },
            onChangerRed: function() {
                var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
                t = o.numberWithCommas(o.getOnlyNumberInString(t)),
                this.inputTien.string = 0 == t ? "" : t
            },
            onClickNap: function() {
                if (this.labelNumber.string.length)
                    if ("1" === this.hinhThuc && this.inputKhop.string.length < 6)
                        cc.RedT.inGame.notice.show({
                            title: "N\u1ea0P MEC",
                            text: "Nh\u1eadp m\xe3 giao d\u1ecbch ng\xe2n h\xe0ng..."
                        });
                    else if ("2" === this.hinhThuc && this.inputSTK.string.length < 6)
                        cc.RedT.inGame.notice.show({
                            title: "N\u1ea0P MEC",
                            text: "Vui l\xf2ng nh\u1eadp ch\xednh x\xe1c s\u1ed1 t\xe0i kho\u1ea3n c\u1ee7a b\u1ea1n."
                        });
                    else if ("3" === this.hinhThuc && this.inputNameGo.string.length < 6)
                        cc.RedT.inGame.notice.show({
                            title: "N\u1ea0P MEC",
                            text: "Vui l\xf2ng nh\u1eadp H\u1ecd T\xean ng\u01b0\u1eddi \u0111i chuy\u1ec3n ti\u1ec1n."
                        });
                    else if (o.getOnlyNumberInString(this.inputTien.string) >> 0 < 2e5)
                        cc.RedT.inGame.notice.show({
                            title: "N\u1ea0P MEC",
                            text: "N\u1ea1p t\u1ed1i thi\u1ec3u 200.000, t\u1ed1i \u0111a 1.000.000.000"
                        });
                    else if (this.inputName.string.length < 6)
                        cc.RedT.inGame.notice.show({
                            title: "N\u1ea0P MEC",
                            text: "Vui l\xf2ng nh\u1eadp ch\xednh x\xe1c H\u1ecd T\xean ng\u01b0\u1eddi g\u1eedi"
                        });
                    else {
                        var t = {
                            hinhthuc: this.hinhThuc,
                            bank: this.labelNumber.string,
                            money: o.getOnlyNumberInString(this.inputTien.string),
                            name: this.inputName.string
                        };
                        "1" === this.hinhThuc && (t.khop = this.inputKhop.string),
                        "2" === this.hinhThuc && (t.stk = this.inputSTK.string),
                        "3" === this.hinhThuc && (t.namego = this.inputNameGo.string),
                        t = {
                            shop: {
                                bank: {
                                    nap: t
                                }
                            }
                        },
                        cc.RedT.send(t)
                    }
                else
                    cc.RedT.inGame.notice.show({
                        title: "N\u1ea0P MEC",
                        text: "Vui l\xf2ng ch\u1ecdn ng\xe2n h\xe0ng mu\u1ed1n n\u1ea1p."
                    })
            }
        }),
        cc._RF.pop()
    }
    , {
        BrowserUtil: "BrowserUtil",
        Helper: "Helper"
    }],
    bankRut: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "e6e82lXaWpFFKSeuqaCN4Qt", "bankRut");
        var n = t("BrowserUtil")
          , o = t("Helper");
        cc.Class({
            extends: cc.Component,
            properties: {
                editBank: cc.EditBox,
                editNumber: cc.EditBox,
                editName: cc.EditBox,
                editBranch: cc.EditBox,
                editRut: cc.EditBox,
                editOTP: cc.EditBox,
                typeOTP: ""
            },
            init: function() {
                var t = this;
                this.editboxs = [this.editBank, this.editNumber, this.editName, this.editBranch, this.editRut, this.editOTP],
                this.keyHandle = function(e) {
                    return e.keyCode === cc.macro.KEY.tab ? (t.isTop() && t.changeNextFocusEditBox(),
                    e.preventDefault && e.preventDefault(),
                    !1) : e.keyCode === cc.macro.KEY.enter ? (n.focusGame(),
                    t.onNapClick(),
                    e.preventDefault && e.preventDefault(),
                    !1) : void 0
                }
            },
            onEnable: function() {
                cc.sys.isBrowser && this.addEvent()
            },
            onDisable: function() {
                cc.sys.isBrowser && this.removeEvent(),
                this.clean()
            },
            addEvent: function() {
                for (var t in cc.systemEvent.on(cc.SystemEvent.EventType.KEY_DOWN, this.onKeyDown, this),
                this.editboxs)
                    n.getHTMLElementByEditBox(this.editboxs[t]).addEventListener("keydown", this.keyHandle, !1)
            },
            removeEvent: function() {
                for (var t in this.editboxs)
                    n.getHTMLElementByEditBox(this.editboxs[t]).removeEventListener("keydown", this.keyHandle, !1);
                cc.systemEvent.off(cc.SystemEvent.EventType.KEY_DOWN, this.onKeyDown, this)
            },
            onKeyDown: function(t) {
                switch (t.keyCode) {
                case cc.macro.KEY.tab:
                    this.isTop() && this.changeNextFocusEditBox();
                    break;
                case cc.macro.KEY.enter:
                    this.isTop() && this.onNapClick()
                }
            },
            changeNextFocusEditBox: function() {
                for (var t = !1, e = 0, i = this.editboxs.length; e < i; e++)
                    if (n.checkEditBoxFocus(this.editboxs[e])) {
                        n.focusEditBox(this.editboxs[e]),
                        t = !0;
                        break
                    }
                !t && 0 < this.editboxs.length && n.focusEditBox(this.editboxs[0])
            },
            isTop: function() {
                return !cc.RedT.inGame.notice.node.active && !cc.RedT.inGame.loading.active
            },
            clean: function() {
                this.editBank.string = this.editNumber.string = this.editName.string = this.editBranch.string = this.editRut.string = this.editOTP.string = ""
            },
            onClickOTP: function() {
                cc.RedT.send({
                    otp: {
                        type: this.typeOTP
                    }
                })
            },
            changerTypeOTP: function(t) {
                this.typeOTP = t.node.name
            },
            onChangerRed: function() {
                var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
                t = o.numberWithCommas(o.getOnlyNumberInString(t)),
                this.editRut.string = 0 == t ? "" : t
            },
            onClick: function() {
                var t = null;
                o.isEmpty(this.editBank.string) || o.isEmpty(this.editNumber.string) || o.isEmpty(this.editName.string) || o.isEmpty(this.editBranch.string) || o.isEmpty(this.editRut.string) || o.isEmpty(this.editOTP.string) ? t = "Ki\u1ec3m tra l\u1ea1i c\xe1c th\xf4ng tin..." : o.getOnlyNumberInString(this.editRut.string) < 1e4 && (t = "S\u1ed1 ti\u1ec1n R\xdaT t\u1ed1i thi\u1ec3u l\xe0 100.000."),
                t ? cc.RedT.inGame.notice.show({
                    title: "L\u1ed6I",
                    text: t
                }) : cc.RedT.send({
                    shop: {
                        bank: {
                            rut: {
                                bank: this.editBank.string,
                                number: this.editNumber.string,
                                name: this.editName.string,
                                branch: this.editBranch.string,
                                rut: o.getOnlyNumberInString(this.editRut.string),
                                otp: this.editOTP.string
                            }
                        }
                    }
                })
            }
        }),
        cc._RF.pop()
    }
    , {
        BrowserUtil: "BrowserUtil",
        Helper: "Helper"
    }],
    bgLoading: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "b29c3M7ShVDkKHKf+49LVQZ", "bgLoading"),
        cc.Class({
            extends: cc.Component,
            properties: {
                text: cc.Label
            },
            onDisable: function() {
                this.text.string = ""
            },
            onData: function(t) {
                void 0 !== t.active && (this.node.active = t.active),
                void 0 !== t.text && (this.text.string = t.text)
            }
        }),
        cc._RF.pop()
    }
    , {}],
    candy_reel_item: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "b4e909CNdZP+6qJOWfTDfrb", "candy_reel_item"),
        cc.Class({
            extends: cc.Component,
            properties: {
                icon: cc.Sprite
            },
            init: function(t) {
                this.RedT = t
            },
            random: function() {
                var t = ~~(7 * Math.random());
                return this.setIcon(t),
                t
            },
            setIcon: function(t) {
                var e = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                this.icon.spriteFrame = this.RedT.icons[t],
                e && (this.data = t)
            }
        }),
        cc._RF.pop()
    }
    , {}],
    dialogHuongDan: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "495d5jwe0pGBIw/joWKvc/9", "dialogHuongDan"),
        cc.Class({
            extends: cc.Component,
            properties: {
                game: cc.Node,
                content: cc.Node,
                title: cc.Label
            },
            init: function() {
                var t = this;
                Promise.all(this.game.children.map(function(t) {
                    return t.children[1].getComponent(cc.Label)
                })).then(function(e) {
                    t.game = e
                })
            },
            selectGame: function(t, e) {
                this.select(e)
            },
            select: function(t) {
                cc.RedT.audio.playClick();
                var e = this;
                Promise.all(this.game.map(function(i) {
                    var n = i.node.parent;
                    n.name == t ? (n.children[0].active = !0,
                    n.pauseSystemEvents(),
                    e.title.string = i.string) : (n.children[0].active = !1,
                    n.resumeSystemEvents())
                })),
                Promise.all(this.content.children.map(function(e) {
                    e.name == t ? e.active = !0 : e.active = !1
                }))
            }
        }),
        cc._RF.pop()
    }
    , {}],
    hoverScale: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "d8e56/FW3FDTab9UduKTQcx", "hoverScale"),
        cc.Class({
            extends: cc.Component,
            properties: {
                pressedScale: 1,
                transDuration: 0
            },
            onLoad: function() {
                this.initScale = this.node.scale,
                this.scaleOnAction = cc.scaleTo(this.transDuration, this.pressedScale),
                this.scaleOffAction = cc.scaleTo(this.transDuration, this.initScale)
            },
            onEnable: function() {
                this.node.on(cc.Node.EventType.MOUSE_ENTER, this.eventOnHover, this),
                this.node.on(cc.Node.EventType.MOUSE_LEAVE, this.eventOffHover, this)
            },
            onDisable: function() {
                this.node.off(cc.Node.EventType.MOUSE_ENTER, this.eventOnHover, this),
                this.node.off(cc.Node.EventType.MOUSE_LEAVE, this.eventOffHover, this)
            },
            eventOnHover: function(t) {
                this.node.stopAllActions(),
                this.node.runAction(this.scaleOnAction)
            },
            eventOffHover: function(t) {
                this.node.stopAllActions(),
                this.node.runAction(this.scaleOffAction)
            }
        }),
        cc._RF.pop()
    }
    , {}],
    iMessage_item: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "08764g9eU1CrrI+WH3GeclU", "iMessage_item"),
        cc.Class({
            extends: cc.Component,
            properties: {
                dot: cc.Node,
                bg: cc.Node,
                title: cc.Label,
                time: cc.Label
            },
            init: function(t) {
                this.RedT = t
            },
            onClick: function() {
                this.RedT.onContentClick(this)
            }
        }),
        cc._RF.pop()
    }
    , {}],
    iMessage: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "70701e+jWpDjIG4eqgLNgmQ", "iMessage");
        var n = t("Helper");
        cc.Class({
            extends: cc.Component,
            properties: {
                news: cc.Label,
                text: cc.Label,
                item: cc.Prefab,
                content: cc.Node,
                message: ""
            },
            onLoad: function() {},
            onEnable: function() {
                cc.RedT.send({
                    message: {
                        update: !0
                    }
                })
            },
            onData: function(t) {
                t.list && (this.list(t.list),
                this.countNews(t.list)),
                t.text && (this.text.string = t.text),
                t.news && (t.news > 0 ? (this.news.node.active = !0,
                this.news.string = t.news) : this.news.node.active = !1)
            },
            list: function(t) {
                this.content.removeAllChildren();
                var e = this;
                Promise.all(t.map(function(t) {
                    var i = cc.instantiate(e.item);
                    (i = i.getComponent("iMessage_item")).init(e),
                    i.title.string = t.title,
                    i.time.string = n.getStringDateByTime(t.time),
                    i.bg.active = !t.read,
                    i.dot.active = e.message == t._id,
                    i.message = t._id,
                    e.content.addChild(i.node)
                }))
            },
            onContentClick: function(t) {
                var e = this;
                t.message != this.message && (t.bg.active = !1,
                cc.RedT.audio.playClick(),
                this.message = t.message,
                this.getContent(),
                t.dot.active = !0,
                Promise.all(this.content.children.filter(function(e) {
                    return e != t.node && (e.children[0].active = !1),
                    e.children[1].active
                })).then(function(t) {
                    (t = t.length) > 0 ? (e.news.node.active = !0,
                    e.news.string = t) : e.news.node.active = !1
                }))
            },
            getContent: function(t) {
                cc.RedT.send({
                    message: {
                        view: this.message
                    }
                })
            },
            reset: function() {
                this.content.removeAllChildren(),
                this.text.string = this.news.string = "",
                this.news.node.active = !1
            },
            countNews: function(t) {
                var e = t.filter(function(t) {
                    return !t.read
                });
                (e = e.length) > 0 ? (this.news.node.active = !0,
                this.news.string = e) : this.news.node.active = !1
            }
        }),
        cc._RF.pop()
    }
    , {
        Helper: "Helper"
    }],
    iconGameBai: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "fbc3eTUdt9BmbNrv1zsHCzT", "iconGameBai"),
        cc.Class({
            extends: cc.Component,
            properties: {
                title: "",
                game: "",
                table2: !0
            },
            openGame: function() {
                cc.RedT.IS_LOGIN ? cc.RedT.inGame.MenuRoom.openGame(this) : cc.RedT.inGame.dialog.showSignIn()
            }
        }),
        cc._RF.pop()
    }
    , {}],
    iconGameHu: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "b464brTuF9Jkai40xgtDiaq", "iconGameHu"),
        cc.Class({
            extends: cc.Component,
            properties: {
                hu100: cc.Label,
                hu1k: cc.Label,
                hu10k: cc.Label
            }
        }),
        cc._RF.pop()
    }
    , {}],
    iconGameTaiXiu: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "f5d22VsrEZLuKko/Zky02F3", "iconGameTaiXiu"),
        cc.Class({
            extends: cc.Component,
            properties: {
                tai: cc.Label,
                xiu: cc.Label
            }
        }),
        cc._RF.pop()
    }
    , {}],
    iconGame: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "a98fahA/phPCZvYv2bUDP1B", "iconGame"),
        cc.Class({
            extends: cc.Component,
            properties: {
                slot: !1,
                mini: !1,
                bai: !1,
                khac: !1
            }
        }),
        cc._RF.pop()
    }
    , {}],
    inputNumber: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "b256eN/SStPwZz/lPd3MUDm", "inputNumber");
        var n = t("BrowserUtil");
        cc.Class({
            extends: cc.Component,
            properties: {},
            onLoad: function() {
                var t = this;
                this.editbox = this.node.getComponent(cc.EditBox),
                this.onShift = !1,
                this.eventKeyDown = function(e) {
                    16 === e.keyCode && (t.onShift = !0,
                    e.preventDefault()),
                    !t.onShift && (e.keyCode >= 48 && e.keyCode <= 57 || e.keyCode >= 96 && e.keyCode <= 105 || e.keyCode >= 37 && e.keyCode <= 40 || 107 === e.keyCode || 109 === e.keyCode || 189 === e.keyCode || 8 === e.keyCode || 13 === e.keyCode) || e.preventDefault()
                }
                ,
                this.eventKeyUp = function(e) {
                    16 === e.keyCode && (e.preventDefault(),
                    t.onShift = !1)
                }
            },
            onEnable: function() {
                cc.sys.isBrowser && this.addEventTT()
            },
            onDisable: function() {
                cc.sys.isBrowser && this.removeEventTT()
            },
            addEventTT: function() {
                n.getHTMLElementByEditBox(this.editbox).addEventListener("keydown", this.eventKeyDown, !1),
                n.getHTMLElementByEditBox(this.editbox).addEventListener("keyup", this.eventKeyUp, !1)
            },
            removeEventTT: function() {
                n.getHTMLElementByEditBox(this.editbox).removeEventListener("keydown", this.eventKeyDown, !1),
                n.getHTMLElementByEditBox(this.editbox).removeEventListener("keyup", this.eventKeyUp, !1)
            }
        }),
        cc._RF.pop()
    }
    , {
        BrowserUtil: "BrowserUtil"
    }],
    itemContentMenu: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "ef328suSpdNvq+JTw+borMJ", "itemContentMenu"),
        cc.Class({
            extends: cc.Component,
            properties: {
                nodeUnSelect: {
                    default: null,
                    type: cc.Node
                },
                nodeSelect: {
                    default: null,
                    type: cc.Node
                },
                text: {
                    default: null,
                    type: cc.Node
                }
            },
            select: function() {
                this.nodeUnSelect.active = !1,
                this.nodeSelect.active = !0,
                this.node.pauseSystemEvents()
            },
            unselect: function() {
                this.nodeUnSelect.active = !0,
                this.nodeSelect.active = !1,
                this.node.resumeSystemEvents()
            }
        }),
        cc._RF.pop()
    }
    , {}],
    itemHeadMenu: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "b32dagCeD1MVp59ygCz6Tsa", "itemHeadMenu"),
        cc.Class({
            extends: cc.Component,
            properties: {
                nodeUnSelect: {
                    default: null,
                    type: cc.Node
                },
                nodeSelect: {
                    default: null,
                    type: cc.Node
                }
            },
            select: function() {
                this.nodeUnSelect.active = !1,
                this.nodeSelect.active = !0,
                this.node.pauseSystemEvents()
            },
            unselect: function() {
                this.nodeUnSelect.active = !0,
                this.nodeSelect.active = !1,
                this.node.resumeSystemEvents()
            }
        }),
        cc._RF.pop()
    }
    , {}],
    kq_xsmb: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "be9a6IySFBEu49sR6oBJMoM", "kq_xsmb");
        var n = t("Helper");
        cc.Class({
            extends: cc.Component,
            properties: {
                date_count: 0,
                date: cc.Label,
                datePre: cc.Label,
                dateNext: cc.Label,
                gdb: cc.Label,
                g1: cc.Label,
                g2: {
                    default: [],
                    type: cc.Label
                },
                g3: {
                    default: [],
                    type: cc.Label
                },
                g4: {
                    default: [],
                    type: cc.Label
                },
                g5: {
                    default: [],
                    type: cc.Label
                },
                g6: {
                    default: [],
                    type: cc.Label
                },
                g7: {
                    default: [],
                    type: cc.Label
                },
                tk0: cc.Label,
                tk1: cc.Label,
                tk2: cc.Label,
                tk3: cc.Label,
                tk4: cc.Label,
                tk5: cc.Label,
                tk6: cc.Label,
                tk7: cc.Label,
                tk8: cc.Label,
                tk9: cc.Label
            },
            onLoad: function() {
                var t = new Date;
                this.date.string = n.numberPad(t.getDate(), 2) + "/" + n.numberPad(t.getMonth() + 1, 2) + "/" + t.getFullYear(),
                this.get_data(),
                (t = new Date).setDate(t.getDate() + 1),
                this.dateNext.string = n.numberPad(t.getDate(), 2) + "/" + n.numberPad(t.getMonth() + 1, 2) + "/" + t.getFullYear(),
                (t = new Date).setDate(t.getDate() - 1),
                this.datePre.string = n.numberPad(t.getDate(), 2) + "/" + n.numberPad(t.getMonth() + 1, 2) + "/" + t.getFullYear()
            },
            get_data: function() {
                cc.RedT.send({
                    g: {
                        xs: {
                            mb: {
                                kq: this.date.string
                            }
                        }
                    }
                })
            },
            onDatePre: function() {
                this.date_count--,
                this.onDateChanget()
            },
            onDateNext: function() {
                this.date_count++,
                this.onDateChanget()
            },
            onDateChanget: function() {
                this.reset();
                var t = new Date;
                t.setDate(t.getDate() + this.date_count),
                this.date.string = n.numberPad(t.getDate(), 2) + "/" + n.numberPad(t.getMonth() + 1, 2) + "/" + t.getFullYear(),
                this.get_data(),
                (t = new Date).setDate(t.getDate() + this.date_count + 1),
                this.dateNext.string = n.numberPad(t.getDate(), 2) + "/" + n.numberPad(t.getMonth() + 1, 2) + "/" + t.getFullYear(),
                (t = new Date).setDate(t.getDate() + this.date_count - 1),
                this.datePre.string = n.numberPad(t.getDate(), 2) + "/" + n.numberPad(t.getMonth() + 1, 2) + "/" + t.getFullYear()
            },
            reset: function() {
                this.gdb.string = "-----",
                this.g1.string = "-----",
                this.g2.forEach(function(t) {
                    t.string = "-----"
                }),
                this.g3.forEach(function(t) {
                    t.string = "-----"
                }),
                this.g4.forEach(function(t) {
                    t.string = "----"
                }),
                this.g5.forEach(function(t) {
                    t.string = "----"
                }),
                this.g6.forEach(function(t) {
                    t.string = "---"
                }),
                this.g7.forEach(function(t) {
                    t.string = "--"
                }),
                this.tk0.string = "-",
                this.tk1.string = "-",
                this.tk2.string = "-",
                this.tk3.string = "-",
                this.tk4.string = "-",
                this.tk5.string = "-",
                this.tk6.string = "-",
                this.tk7.string = "-",
                this.tk8.string = "-",
                this.tk9.string = "-"
            },
            onData: function(t) {
                t.gdb && (this.gdb.string = t.gdb),
                t.g1 && (this.g1.string = t.g1),
                this.g2.forEach(function(e, i) {
                    t.g2[i] && (e.string = t.g2[i])
                }),
                this.g3.forEach(function(e, i) {
                    t.g3[i] && (e.string = t.g3[i])
                }),
                this.g4.forEach(function(e, i) {
                    t.g4[i] && (e.string = t.g4[i])
                }),
                this.g5.forEach(function(e, i) {
                    t.g5[i] && (e.string = t.g5[i])
                }),
                this.g6.forEach(function(e, i) {
                    t.g6[i] && (e.string = t.g6[i])
                }),
                this.g7.forEach(function(e, i) {
                    t.g7[i] && (e.string = t.g7[i])
                });
                var e = [t.g1.substring(t.g1.length - 2), t.gdb.substring(t.gdb.length - 2)].concat(t.g2.map(function(t) {
                    return t.substring(t.length - 2)
                }), t.g3.map(function(t) {
                    return t.substring(t.length - 2)
                }), t.g4.map(function(t) {
                    return t.substring(t.length - 2)
                }), t.g5.map(function(t) {
                    return t.substring(t.length - 2)
                }), t.g6.map(function(t) {
                    return t.substring(t.length - 2)
                }), t.g7.map(function(t) {
                    return t.substring(t.length - 2)
                }))
                  , i = e.filter(function(t) {
                    return "0" === t.charAt()
                })
                  , n = e.filter(function(t) {
                    return "1" === t.charAt()
                })
                  , o = e.filter(function(t) {
                    return "2" === t.charAt()
                })
                  , c = e.filter(function(t) {
                    return "3" === t.charAt()
                })
                  , s = e.filter(function(t) {
                    return "4" === t.charAt()
                })
                  , a = e.filter(function(t) {
                    return "5" === t.charAt()
                })
                  , h = e.filter(function(t) {
                    return "6" === t.charAt()
                })
                  , r = e.filter(function(t) {
                    return "7" === t.charAt()
                })
                  , u = e.filter(function(t) {
                    return "8" === t.charAt()
                })
                  , d = e.filter(function(t) {
                    return "9" === t.charAt()
                });
                i.length > 0 && (this.tk0.string = i.join(", ")),
                n.length > 0 && (this.tk1.string = n.join(", ")),
                o.length > 0 && (this.tk2.string = o.join(", ")),
                c.length > 0 && (this.tk3.string = c.join(", ")),
                s.length > 0 && (this.tk4.string = s.join(", ")),
                a.length > 0 && (this.tk5.string = a.join(", ")),
                h.length > 0 && (this.tk6.string = h.join(", ")),
                r.length > 0 && (this.tk7.string = r.join(", ")),
                u.length > 0 && (this.tk8.string = u.join(", ")),
                d.length > 0 && (this.tk9.string = d.join(", "))
            }
        }),
        cc._RF.pop()
    }
    , {
        Helper: "Helper"
    }],
    landingSuKien: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "0da29aT5mZDCY+EkiAB02lS", "landingSuKien"),
        cc.Class({
            extends: cc.Component,
            properties: {},
            init: function() {
                var t = localStorage.getItem("landingSuKien");
                this.node.active = null == t
            },
            closeSuKien: function() {
                localStorage.setItem("landingSuKien", "1"),
                this.node.active = !1
            },
            onData: function(t) {
                void 0 !== t.active && (this.node.active = t.active),
                void 0 !== t.text && (this.text.string = t.text)
            }
        }),
        cc._RF.pop()
    }
    , {}],
    md5: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "a28a7Ff2hRIlJEpUUASSYZ0", "md5"),
        function() {
            var i = t("crypt")
              , n = t("charenc").utf8
              , o = t("is-buffer")
              , c = t("charenc").bin
              , s = function t(e, s) {
                e.constructor == String ? e = s && "binary" === s.encoding ? c.stringToBytes(e) : n.stringToBytes(e) : o(e) ? e = Array.prototype.slice.call(e, 0) : Array.isArray(e) || (e = e.toString());
                for (var a = i.bytesToWords(e), h = 8 * e.length, r = 1732584193, u = -271733879, d = -1732584194, l = 271733878, p = 0; p < a.length; p++)
                    a[p] = 16711935 & (a[p] << 8 | a[p] >>> 24) | 4278255360 & (a[p] << 24 | a[p] >>> 8);
                a[h >>> 5] |= 128 << h % 32,
                a[14 + (h + 64 >>> 9 << 4)] = h;
                var g = t._ff
                  , m = t._gg
                  , f = t._hh
                  , v = t._ii;
                for (p = 0; p < a.length; p += 16) {
                    var T = r
                      , b = u
                      , _ = d
                      , C = l;
                    u = v(u = v(u = v(u = v(u = f(u = f(u = f(u = f(u = m(u = m(u = m(u = m(u = g(u = g(u = g(u = g(u, d = g(d, l = g(l, r = g(r, u, d, l, a[p + 0], 7, -680876936), u, d, a[p + 1], 12, -389564586), r, u, a[p + 2], 17, 606105819), l, r, a[p + 3], 22, -1044525330), d = g(d, l = g(l, r = g(r, u, d, l, a[p + 4], 7, -176418897), u, d, a[p + 5], 12, 1200080426), r, u, a[p + 6], 17, -1473231341), l, r, a[p + 7], 22, -45705983), d = g(d, l = g(l, r = g(r, u, d, l, a[p + 8], 7, 1770035416), u, d, a[p + 9], 12, -1958414417), r, u, a[p + 10], 17, -42063), l, r, a[p + 11], 22, -1990404162), d = g(d, l = g(l, r = g(r, u, d, l, a[p + 12], 7, 1804603682), u, d, a[p + 13], 12, -40341101), r, u, a[p + 14], 17, -1502002290), l, r, a[p + 15], 22, 1236535329), d = m(d, l = m(l, r = m(r, u, d, l, a[p + 1], 5, -165796510), u, d, a[p + 6], 9, -1069501632), r, u, a[p + 11], 14, 643717713), l, r, a[p + 0], 20, -373897302), d = m(d, l = m(l, r = m(r, u, d, l, a[p + 5], 5, -701558691), u, d, a[p + 10], 9, 38016083), r, u, a[p + 15], 14, -660478335), l, r, a[p + 4], 20, -405537848), d = m(d, l = m(l, r = m(r, u, d, l, a[p + 9], 5, 568446438), u, d, a[p + 14], 9, -1019803690), r, u, a[p + 3], 14, -187363961), l, r, a[p + 8], 20, 1163531501), d = m(d, l = m(l, r = m(r, u, d, l, a[p + 13], 5, -1444681467), u, d, a[p + 2], 9, -51403784), r, u, a[p + 7], 14, 1735328473), l, r, a[p + 12], 20, -1926607734), d = f(d, l = f(l, r = f(r, u, d, l, a[p + 5], 4, -378558), u, d, a[p + 8], 11, -2022574463), r, u, a[p + 11], 16, 1839030562), l, r, a[p + 14], 23, -35309556), d = f(d, l = f(l, r = f(r, u, d, l, a[p + 1], 4, -1530992060), u, d, a[p + 4], 11, 1272893353), r, u, a[p + 7], 16, -155497632), l, r, a[p + 10], 23, -1094730640), d = f(d, l = f(l, r = f(r, u, d, l, a[p + 13], 4, 681279174), u, d, a[p + 0], 11, -358537222), r, u, a[p + 3], 16, -722521979), l, r, a[p + 6], 23, 76029189), d = f(d, l = f(l, r = f(r, u, d, l, a[p + 9], 4, -640364487), u, d, a[p + 12], 11, -421815835), r, u, a[p + 15], 16, 530742520), l, r, a[p + 2], 23, -995338651), d = v(d, l = v(l, r = v(r, u, d, l, a[p + 0], 6, -198630844), u, d, a[p + 7], 10, 1126891415), r, u, a[p + 14], 15, -1416354905), l, r, a[p + 5], 21, -57434055), d = v(d, l = v(l, r = v(r, u, d, l, a[p + 12], 6, 1700485571), u, d, a[p + 3], 10, -1894986606), r, u, a[p + 10], 15, -1051523), l, r, a[p + 1], 21, -2054922799), d = v(d, l = v(l, r = v(r, u, d, l, a[p + 8], 6, 1873313359), u, d, a[p + 15], 10, -30611744), r, u, a[p + 6], 15, -1560198380), l, r, a[p + 13], 21, 1309151649), d = v(d, l = v(l, r = v(r, u, d, l, a[p + 4], 6, -145523070), u, d, a[p + 11], 10, -1120210379), r, u, a[p + 2], 15, 718787259), l, r, a[p + 9], 21, -343485551),
                    r = r + T >>> 0,
                    u = u + b >>> 0,
                    d = d + _ >>> 0,
                    l = l + C >>> 0
                }
                return i.endian([r, u, d, l])
            };
            s._ff = function(t, e, i, n, o, c, s) {
                var a = t + (e & i | ~e & n) + (o >>> 0) + s;
                return (a << c | a >>> 32 - c) + e
            }
            ,
            s._gg = function(t, e, i, n, o, c, s) {
                var a = t + (e & n | i & ~n) + (o >>> 0) + s;
                return (a << c | a >>> 32 - c) + e
            }
            ,
            s._hh = function(t, e, i, n, o, c, s) {
                var a = t + (e ^ i ^ n) + (o >>> 0) + s;
                return (a << c | a >>> 32 - c) + e
            }
            ,
            s._ii = function(t, e, i, n, o, c, s) {
                var a = t + (i ^ (e | ~n)) + (o >>> 0) + s;
                return (a << c | a >>> 32 - c) + e
            }
            ,
            s._blocksize = 16,
            s._digestsize = 16,
            e.exports = function(t, e) {
                if (void 0 === t || null === t)
                    throw new Error("Illegal argument " + t);
                var n = i.wordsToBytes(s(t, e));
                return e && e.asBytes ? n : e && e.asString ? c.bytesToString(n) : i.bytesToHex(n)
            }
        }(),
        cc._RF.pop()
    }
    , {
        charenc: 1,
        crypt: 2,
        "is-buffer": 3
    }],
    miniBigWin: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "1b515XdufZBFaOcG7quJClg", "miniBigWin");
        var n = t("Helper").numberTo;
        cc.Class({
            extends: cc.Component,
            properties: {
                bet: cc.Label
            },
            onLoad: function() {
                this.bet.font = this.node.red ? cc.RedT.util.fontCong : cc.RedT.util.fontTru,
                this.node.runAction(cc.sequence(cc.delayTime(.2), cc.callFunc(function() {
                    cc.RedT.audio.playEf("moneywin"),
                    n(this.bet, 0, this.node.bet, 1e3, !0)
                }, this)))
            }
        }),
        cc._RF.pop()
    }
    , {
        Helper: "Helper"
    }],
    mini_warning: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "c832drPwXtFyrxiOXSF7olJ", "mini_warning"),
        cc.Class({
            extends: cc.Component,
            properties: {
                text: {
                    default: null,
                    type: cc.Label
                }
            },
            onEnable: function() {
                this.node.runAction(cc.sequence(cc.spawn(cc.scaleTo(.09, 1), cc.fadeTo(.09, 255)), cc.delayTime(2.5), cc.spawn(cc.scaleTo(.09, 1.5), cc.fadeTo(.09, 0)), cc.callFunc(function() {
                    this.node.destroyAllChildren(),
                    this.node.destroy()
                }, this)))
            }
        }),
        cc._RF.pop()
    }
    , {}],
    popupMinigame: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "acd26OFlQpFU6xTJ63KhBKq", "popupMinigame"),
        cc.Class({
            extends: cc.Component,
            properties: {
                list: {
                    default: null,
                    type: cc.Node
                },
                time: {
                    default: null,
                    type: cc.Label
                },
                nodeTime: {
                    default: null,
                    type: cc.Node
                },
                panel: {
                    default: null,
                    type: cc.Node
                }
            },
            onLoad: function() {
                cc.RedT.setting.popupMini = cc.RedT.setting.popupMini || {},
                this.ttOffset = null,
                this.ttOffset2 = null,
                this.toggleRuning = !1,
                void 0 !== cc.RedT.setting.popupMini.position && (this.node.position = cc.RedT.setting.popupMini.position),
                void 0 !== cc.RedT.setting.popupMini.open && (cc.RedT.setting.popupMini.open ? (this.list.active = !0,
                this.nodeTime.position = cc.v2(-155.7, -5.6),
                this.list.scale = 1) : (this.nodeTime.position = cc.v2(25, 43),
                this.list.scale = .2,
                this.list.active = !1))
            },
            onEnable: function() {
                this.panel.on(cc.Node.EventType.TOUCH_START, this.eventStart, this),
                this.panel.on(cc.Node.EventType.TOUCH_MOVE, this.eventMove, this),
                this.panel.on(cc.Node.EventType.TOUCH_END, this.eventEnd, this),
                this.panel.on(cc.Node.EventType.TOUCH_CANCEL, this.eventEnd, this),
                this.panel.on(cc.Node.EventType.MOUSE_ENTER, this.setTop, this)
            },
            onDisable: function() {
                this.panel.off(cc.Node.EventType.TOUCH_START, this.eventStart, this),
                this.panel.off(cc.Node.EventType.TOUCH_MOVE, this.eventMove, this),
                this.panel.off(cc.Node.EventType.TOUCH_END, this.eventEnd, this),
                this.panel.off(cc.Node.EventType.TOUCH_CANCEL, this.eventEnd, this),
                this.panel.off(cc.Node.EventType.MOUSE_ENTER, this.setTop, this)
            },
            eventStart: function(t) {
                this.setTop(),
                this.ttOffset = cc.v2(t.touch.getLocationX() - this.node.position.x, t.touch.getLocationY() - this.node.position.y),
                this.ttOffset2 = cc.v2(t.touch.getLocationX() - (t.touch.getLocationX() - this.node.position.x), t.touch.getLocationY() - (t.touch.getLocationY() - this.node.position.y))
            },
            eventMove: function(t) {
                this.node.position = cc.v2(t.touch.getLocationX() - this.ttOffset.x, t.touch.getLocationY() - this.ttOffset.y)
            },
            eventEnd: function(t) {
                cc.RedT.setting.popupMini.position = this.node.position,
                this.xChanger = this.ttOffset2.x - (t.touch.getLocationX() - this.ttOffset.x),
                this.yChanger = this.ttOffset2.y - (t.touch.getLocationY() - this.ttOffset.y),
                this.xChanger < 5 && this.xChanger > -5 && this.yChanger < 5 && this.yChanger > -5 && this.toggle()
            },
            toggle: function() {
                cc.RedT.audio.playClick(),
                this.toggleRuning || (this.toggleRuning = !0,
                this.list.stopAllActions(),
                this.list.active ? (cc.RedT.setting.popupMini.open = !1,
                this.nodeTime.active ? this.nodeTime.runAction(cc.moveTo(.3, cc.v2(25, 43))) : this.nodeTime.position = cc.v2(25, 43),
                this.list.runAction(cc.sequence(cc.spawn(cc.scaleTo(.3, .2).easing(cc.easeBackIn(3)), cc.rotateTo(.3, -720)), cc.callFunc(function() {
                    this.toggleRuning = this.list.active = !1
                }, this)))) : (this.list.active = cc.RedT.setting.popupMini.open = !0,
                this.nodeTime.active ? this.nodeTime.runAction(cc.moveTo(.3, cc.v2(-155.7, -5.6))) : this.nodeTime.position = cc.v2(-155.7, -5.6),
                this.list.runAction(cc.sequence(cc.spawn(cc.scaleTo(.3, 1).easing(cc.easeBackOut(3)), cc.rotateTo(.3, 720)), cc.callFunc(function() {
                    this.toggleRuning = !1
                }, this)))))
            },
            setTop: function() {
                this.node.parent.insertChild(this.node)
            }
        }),
        cc._RF.pop()
    }
    , {}],
    popupSuKien: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "65d73UFk9dPHbcVrWcgDnBd", "popupSuKien");
        var n = t("Dialog");
        cc.Class({
            extends: cc.Component,
            properties: {
                panel: {
                    default: null,
                    type: cc.Node
                },
                dialog: n
            },
            onEnable: function() {
                this.panel.on(cc.Node.EventType.TOUCH_START, this.eventStart, this),
                this.panel.on(cc.Node.EventType.TOUCH_MOVE, this.eventMove, this),
                this.panel.on(cc.Node.EventType.TOUCH_END, this.eventEnd, this),
                this.panel.on(cc.Node.EventType.TOUCH_CANCEL, this.eventEnd, this),
                this.panel.on(cc.Node.EventType.MOUSE_ENTER, this.setTop, this)
            },
            onDisable: function() {
                this.panel.off(cc.Node.EventType.TOUCH_START, this.eventStart, this),
                this.panel.off(cc.Node.EventType.TOUCH_MOVE, this.eventMove, this),
                this.panel.off(cc.Node.EventType.TOUCH_END, this.eventEnd, this),
                this.panel.off(cc.Node.EventType.TOUCH_CANCEL, this.eventEnd, this),
                this.panel.off(cc.Node.EventType.MOUSE_ENTER, this.setTop, this)
            },
            eventStart: function(t) {
                this.setTop(),
                this.ttOffset = cc.v2(t.touch.getLocationX() - this.node.position.x, t.touch.getLocationY() - this.node.position.y),
                this.ttOffset2 = cc.v2(t.touch.getLocationX() - (t.touch.getLocationX() - this.node.position.x), t.touch.getLocationY() - (t.touch.getLocationY() - this.node.position.y))
            },
            eventMove: function(t) {
                this.node.position = cc.v2(t.touch.getLocationX() - this.ttOffset.x, t.touch.getLocationY() - this.ttOffset.y)
            },
            eventEnd: function(t) {
                this.xChanger = this.ttOffset2.x - (t.touch.getLocationX() - this.ttOffset.x),
                this.yChanger = this.ttOffset2.y - (t.touch.getLocationY() - this.ttOffset.y),
                this.xChanger < 5 && this.xChanger > -5 && this.yChanger < 5 && this.yChanger > -5 && this.toggle()
            },
            toggle: function(t) {
                this.dialog.showDEvent(t)
            },
            setTop: function() {
                this.node.parent.insertChild(this.node)
            }
        }),
        cc._RF.pop()
    }
    , {
        Dialog: "Dialog"
    }],
    popupTopHu: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "60851P7puJFtJI47yoz+HGT", "popupTopHu");
        var n = t("Helper");
        cc.Class({
            extends: cc.Component,
            properties: {
                content: {
                    default: null,
                    type: cc.Node
                },
                body: {
                    default: null,
                    type: cc.Node
                },
                nodeRed: {
                    default: null,
                    type: cc.Node
                },
                nodeXu: {
                    default: null,
                    type: cc.Node
                },
                header: {
                    default: null,
                    type: cc.Node
                },
                panel: {
                    default: null,
                    type: cc.Node
                },
                x: {
                    default: [],
                    type: cc.SpriteFrame
                },
                red: !1,
                bet: "",
                spriteBetON: {
                    default: [],
                    type: cc.SpriteFrame
                },
                spriteBetOFF: {
                    default: [],
                    type: cc.SpriteFrame
                }
            },
            init: function(t) {
                this.RedT = t,
                cc.RedT.setting.topHu = cc.RedT.setting.topHu || {},
                void 0 !== cc.RedT.setting.topHu.position && (this.node.position = cc.RedT.setting.topHu.position),
                void 0 !== cc.RedT.setting.topHu.open && (this.body.active = cc.RedT.setting.topHu.open),
                void 0 !== cc.RedT.setting.topHu.data && this.onData(cc.RedT.setting.topHu.data)
            },
            onLoad: function() {
                this.ttOffset = null,
                this.ttOffset2 = null,
                this.toggleRuning = !1,
                Promise.all(this.content.children.map(function(t) {
                    t.hu = t.children[3].getComponent(cc.Label),
                    t.xHu = t.children[0].getComponent(cc.Sprite)
                }))
            },
            onEnable: function() {
                this.panel.on(cc.Node.EventType.TOUCH_START, this.eventStart, this),
                this.panel.on(cc.Node.EventType.TOUCH_MOVE, this.eventMove, this),
                this.panel.on(cc.Node.EventType.TOUCH_END, this.eventEnd, this),
                this.panel.on(cc.Node.EventType.TOUCH_CANCEL, this.eventEnd, this),
                this.panel.on(cc.Node.EventType.MOUSE_ENTER, this.setTop, this),
                this.onChangerBet(null, "100")
            },
            onDisable: function() {
                this.panel.off(cc.Node.EventType.TOUCH_START, this.eventStart, this),
                this.panel.off(cc.Node.EventType.TOUCH_MOVE, this.eventMove, this),
                this.panel.off(cc.Node.EventType.TOUCH_END, this.eventEnd, this),
                this.panel.off(cc.Node.EventType.TOUCH_CANCEL, this.eventEnd, this),
                this.panel.off(cc.Node.EventType.MOUSE_ENTER, this.setTop, this)
            },
            eventStart: function(t) {
                this.setTop(),
                this.ttOffset = cc.v2(t.touch.getLocationX() - this.node.position.x, t.touch.getLocationY() - this.node.position.y),
                this.ttOffset2 = cc.v2(t.touch.getLocationX() - (t.touch.getLocationX() - this.node.position.x), t.touch.getLocationY() - (t.touch.getLocationY() - this.node.position.y))
            },
            eventMove: function(t) {
                this.node.position = cc.v2(t.touch.getLocationX() - this.ttOffset.x, t.touch.getLocationY() - this.ttOffset.y)
            },
            eventEnd: function(t) {
                cc.RedT.setting.topHu.position = this.node.position,
                this.xChanger = this.ttOffset2.x - (t.touch.getLocationX() - this.ttOffset.x),
                this.yChanger = this.ttOffset2.y - (t.touch.getLocationY() - this.ttOffset.y),
                this.xChanger < 5 && this.xChanger > -5 && this.yChanger < 5 && this.yChanger > -5 && this.toggle()
            },
            toggle: function() {
                cc.RedT.audio.playClick(),
                this.body.active = cc.RedT.setting.topHu.open = !this.body.active,
                this.onChangerData()
            },
            onChangerCoint: function() {
                this.red = !this.red,
                this.nodeRed.active = !this.nodeRed.active,
                this.nodeXu.active = !this.nodeXu.active,
                this.onChangerData()
            },
            onChangerBet: function(t, e) {
                switch (this.bet = e,
                this.header.children[0].children[0].getComponent(cc.Sprite).spriteFrame = this.spriteBetOFF[0],
                this.header.children[1].children[0].getComponent(cc.Sprite).spriteFrame = this.spriteBetOFF[1],
                this.header.children[2].children[0].getComponent(cc.Sprite).spriteFrame = this.spriteBetOFF[2],
                e) {
                case "100":
                    this.header.children[0].children[0].getComponent(cc.Sprite).spriteFrame = this.spriteBetON[0];
                    break;
                case "1000":
                    this.header.children[1].children[0].getComponent(cc.Sprite).spriteFrame = this.spriteBetON[1];
                    break;
                case "10000":
                    this.header.children[2].children[0].getComponent(cc.Sprite).spriteFrame = this.spriteBetON[2]
                }
                this.onChangerData()
            },
            onData: function(t) {
                cc.RedT.setting.topHu.data = t,
                this.body.active && this.onChangerData(),
                this.onChangerGame()
            },
            onChangerData: function() {
                if (void 0 !== cc.RedT.setting.topHu.data) {
                    var t = this
                      , e = [];
                    Promise.all(this.content.children.map(function(i) {
                        var n = i.name
                          , o = cc.RedT.setting.topHu.data[n].filter(function(e) {
                            return e.type == t.bet && e.red == t.red
                        });
                        return e[n] = i,
                        o.length ? o[0].name = n : o[0] = {
                            name: n,
                            bet: 0
                        },
                        o[0]
                    })).then(function(i) {
                        var o = i.sort(function(t, e) {
                            return e.bet - t.bet
                        });
                        Promise.all(o.map(function(i, o) {
                            var c = e[i.name];
                            c.stopAllActions();
                            var s = -(75 * (o + 1) - 37.5);
                            c.runAction(cc.moveTo(.2, cc.v2(0, s))),
                            n.getOnlyNumberInString(c.hu.string) - i.bet != 0 && n.numberTo(c.hu, n.getOnlyNumberInString(c.hu.string), i.bet, 4900, !0),
                            i.balans > 0 && t.x[i.x - 2] ? (c.xHu.node.active = !0,
                            c.xHu.spriteFrame = t.x[i.x - 2]) : c.xHu.node.active = !1
                        }))
                    })
                }
            },
            onChangerGame: function() {
                this.RedT.MiniPoker.onGetHu(),
                this.RedT.BaCay.onGetHu(),
                this.RedT.BigBabol.onGetHu(),
                this.RedT.CaoThap.onGetHu(),
                this.RedT.AngryBirds.onGetHu(),
                this.RedT.MegaJackpot.onGetHu(),
                void 0 !== cc.RedT.inGame.onGetHu && cc.RedT.inGame.onGetHu()
            },
            setTop: function() {
                this.node.parent.insertChild(this.node)
            }
        }),
        cc._RF.pop()
    }
    , {
        Helper: "Helper"
    }],
    ruttien: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "1a558HqQAZIvJCav2OB+DnX", "ruttien");
        var n = t("Bank");
        cc.Class({
            extends: cc.Component,
            properties: {
                header: {
                    default: null,
                    type: cc.Node
                },
                NapRed: {
                    default: null,
                    type: cc.Node
                },
                TieuRed: {
                    default: null,
                    type: cc.Node
                },
                ChuyenRed: {
                    default: null,
                    type: cc.Node
                },
                Bank: n
            },
            init: function() {
                var t = this;
                this.NapRed = this.NapRed.getComponent("NapRed"),
                this.TieuRed = this.TieuRed.getComponent("TieuRed"),
                this.ChuyenRed = this.ChuyenRed.getComponent("ChuyenRed"),
                this.NapRed.init(),
                this.TieuRed.init(),
                this.ChuyenRed.init(),
                this.Bank.init(),
                this.body = [this.NapRed, this.TieuRed, this.ChuyenRed, this.Bank],
                Promise.all(this.header.children.map(function(t) {
                    return t.getComponent("itemHeadMenu")
                })).then(function(e) {
                    t.header = e
                })
            },
            onEnable: function() {
                cc.RedT.inGame.header.node.active = !1
            },
            onDisable: function() {
                cc.RedT.inGame.header.node.active = !0
            },
            onSelectHead: function(t, e) {
                Promise.all(this.header.map(function(t) {
                    t.node.name == e ? t.select() : t.unselect()
                })),
                Promise.all(this.body.map(function(t) {
                    t.node.name == e ? t.node.active = !0 : t.node.active = !1
                }))
            },
            superView: function(t) {
                "NapRed" == t || "ThongTinNapRed" == t || "QuyDinhNapRed" == t ? (this.onSelectHead(null, "NapRed"),
                "NapRed" != t && this.NapRed.onSelectHead(null, t)) : "TieuRed" == t || "MuaXu" == t || "MuaTheNap" == t ? (this.onSelectHead(null, "TieuRed"),
                "TieuRed" != t && this.TieuRed.onSelectHead(null, t)) : "ChuyenRed" == t && this.onSelectHead(null, "ChuyenRed")
            },
            onData: function(t) {
                void 0 !== t.nap_red && this.NapRed.onData(t.nap_red),
                void 0 !== t.mua_the_nap && this.TieuRed.MuaTheCao.onData(t.mua_the_nap),
                void 0 !== t.chuyen_red && this.ChuyenRed.onData(t.chuyen_red),
                t.bank && this.Bank.onData(t.bank)
            }
        }),
        cc._RF.pop()
    }
    , {
        Bank: "Bank"
    }],
    shopMuaTheCao: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "36ec7BUYDJJTorK1lfR1/DA", "shopMuaTheCao");
        var n = t("BrowserUtil")
          , o = t("Helper");
        cc.Class({
            extends: cc.Component,
            properties: {
                NhanhMang: {
                    default: null,
                    type: cc.Label
                },
                MenhGia: {
                    default: null,
                    type: cc.Label
                },
                editSoLuong: {
                    default: null,
                    type: cc.EditBox
                },
                editOTP: {
                    default: null,
                    type: cc.EditBox
                },
                moreNhaMang: {
                    default: null,
                    type: cc.Node
                },
                moreMenhGia: {
                    default: null,
                    type: cc.Node
                },
                scrollviewNhaMang: {
                    default: null,
                    type: cc.ScrollView
                },
                scrollviewMenhGia: {
                    default: null,
                    type: cc.ScrollView
                },
                bangGia: {
                    default: null,
                    type: cc.ScrollView
                },
                prefabLeft: {
                    default: null,
                    type: cc.Prefab
                },
                prefabRight: {
                    default: null,
                    type: cc.Prefab
                },
                typeOTP: ""
            },
            init: function() {
                var t = this;
                this.isLoaded = !1,
                this.editboxs = [this.editSoLuong, this.editOTP],
                this.keyHandle = function(e) {
                    return e.keyCode === cc.macro.KEY.tab ? (t.isTop() && t.changeNextFocusEditBox(),
                    e.preventDefault && e.preventDefault(),
                    !1) : e.keyCode === cc.macro.KEY.enter ? (n.focusGame(),
                    t.onClickMua(),
                    e.preventDefault && e.preventDefault(),
                    !1) : void 0
                }
            },
            onEnable: function() {
                cc.sys.isBrowser && this.addEvent(),
                this.isLoaded || cc.RedT.send({
                    shop: {
                        info_mua: !0
                    }
                })
            },
            onDisable: function() {
                this.moreNhaMang.active = this.moreMenhGia.active = !1,
                cc.sys.isBrowser && this.removeEvent(),
                this.clean()
            },
            addEvent: function() {
                for (var t in cc.systemEvent.on(cc.SystemEvent.EventType.KEY_DOWN, this.onKeyDown, this),
                this.editboxs)
                    n.getHTMLElementByEditBox(this.editboxs[t]).addEventListener("keydown", this.keyHandle, !1)
            },
            removeEvent: function() {
                for (var t in this.editboxs)
                    n.getHTMLElementByEditBox(this.editboxs[t]).removeEventListener("keydown", this.keyHandle, !1);
                cc.systemEvent.off(cc.SystemEvent.EventType.KEY_DOWN, this.onKeyDown, this)
            },
            onKeyDown: function(t) {
                switch (t.keyCode) {
                case cc.macro.KEY.tab:
                    this.isTop() && this.changeNextFocusEditBox();
                    break;
                case cc.macro.KEY.enter:
                    this.isTop() && this.onClickMua()
                }
            },
            changeNextFocusEditBox: function() {
                for (var t = !1, e = 0, i = this.editboxs.length; e < i; e++)
                    if (n.checkEditBoxFocus(this.editboxs[e])) {
                        n.focusEditBox(this.editboxs[e]),
                        t = !0;
                        break
                    }
                !t && 0 < this.editboxs.length && n.focusEditBox(this.editboxs[0])
            },
            isTop: function() {
                return !(this.moreNhaMang.active || this.moreMenhGia.active || cc.RedT.inGame.notice.node.active || cc.RedT.inGame.loading.active)
            },
            clean: function() {
                this.editSoLuong.string = ""
            },
            toggleMoreNhaMang: function() {
                this.moreNhaMang.active = !this.moreNhaMang.active,
                this.moreMenhGia.active = !1
            },
            toggleMoreMenhGia: function() {
                this.moreMenhGia.active = !this.moreMenhGia.active
            },
            infoSet: function(t, e, i) {
                var n = this
                  , c = arguments.length > 3 && void 0 !== arguments[3] && arguments[3]
                  , s = this;
                t.length > 0 && Promise.all(t.map(function(t, n) {
                    var a = cc.instantiate(s.prefabLeft)
                      , h = a.getComponent("NapRed_itemOne");
                    if (h.init(s, e, i),
                    c)
                        0 == n && (h.background.active = !0,
                        s.NhanhMang.string = t.name),
                        h.text.string = t.name,
                        s.scrollviewNhaMang.content.addChild(a);
                    else {
                        var r = o.numberWithCommas(t.name)
                          , u = o.numberWithCommas(t.values);
                        0 == n && (h.background.active = !0,
                        s.MenhGia.string = r),
                        h.text.string = r,
                        s.scrollviewMenhGia.content.addChild(a);
                        var d = cc.instantiate(s.prefabRight);
                        d.getComponent("NapRed_itemTT").init(r, u),
                        s.bangGia.content.addChild(d)
                    }
                    return h
                })).then(function(t) {
                    n[e] = t
                })
            },
            onData: function(t) {
                void 0 === t.info || this.isLoaded || (this.isLoaded = !0,
                void 0 !== t.info.nhamang && this.infoSet(t.info.nhamang, "nhamangList", "NhanhMang", !0),
                void 0 !== t.info.menhgia && this.infoSet(t.info.menhgia, "menhgiaList", "MenhGia"))
            },
            onClickMua: function() {
                var t = this.editSoLuong.string >> 0;
                t > 3 || t < 0 ? cc.RedT.inGame.notice.show({
                    title: "MUA TH\u1eba",
                    text: "S\u1ed1 l\u01b0\u1ee3ng kh\xf4ng h\u1ee3p l\u1ec7..."
                }) : 4 != this.editOTP.string.length ? cc.RedT.inGame.notice.show({
                    title: "L\u1ed6I",
                    text: "M\xe3 OTP kh\xf4ng \u0111\xfang..."
                }) : cc.RedT.send({
                    shop: {
                        mua_the: {
                            nhamang: this.NhanhMang.string,
                            menhgia: o.getOnlyNumberInString(this.MenhGia.string),
                            soluong: this.editSoLuong.string,
                            otp: this.editOTP.string
                        }
                    }
                })
            },
            onClickOTP: function() {
                cc.RedT.send({
                    otp: {
                        type: this.typeOTP
                    }
                })
            },
            changerTypeOTP: function(t) {
                this.typeOTP = t.node.name
            }
        }),
        cc._RF.pop()
    }
    , {
        BrowserUtil: "BrowserUtil",
        Helper: "Helper"
    }],
    shopMuaXu: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "e3d68ruZCVJyZezBdPhX4eo", "shopMuaXu");
        var n = t("Helper")
          , o = t("BrowserUtil");
        cc.Class({
            extends: cc.Component,
            properties: {
                xu: {
                    default: null,
                    type: cc.Label
                },
                red: {
                    default: null,
                    type: cc.EditBox
                },
                captcha: {
                    default: null,
                    type: cc.EditBox
                },
                capchaSprite: cc.Sprite
            },
            onLoad: function() {
                var t = this;
                this.editboxs = [this.red, this.captcha],
                this.keyHandle = function(e) {
                    return e.keyCode === cc.macro.KEY.tab ? (t.changeNextFocusEditBox(),
                    e.preventDefault && e.preventDefault(),
                    !1) : e.keyCode === cc.macro.KEY.enter ? (o.focusGame(),
                    t.onClickMua(),
                    e.preventDefault && e.preventDefault(),
                    !1) : void 0
                }
            },
            onEnable: function() {
                cc.sys.isBrowser && this.addEvent(),
                this.reCaptcha()
            },
            onDisable: function() {
                cc.sys.isBrowser && this.removeEvent(),
                this.clean()
            },
            addEvent: function() {
                for (var t in cc.systemEvent.on(cc.SystemEvent.EventType.KEY_DOWN, this.onKeyDown, this),
                this.editboxs)
                    o.getHTMLElementByEditBox(this.editboxs[t]).addEventListener("keydown", this.keyHandle, !1)
            },
            removeEvent: function() {
                for (var t in this.editboxs)
                    o.getHTMLElementByEditBox(this.editboxs[t]).removeEventListener("keydown", this.keyHandle, !1);
                cc.systemEvent.off(cc.SystemEvent.EventType.KEY_DOWN, this.onKeyDown, this)
            },
            onKeyDown: function(t) {
                switch (t.keyCode) {
                case cc.macro.KEY.tab:
                    this.isTop() && this.changeNextFocusEditBox();
                    break;
                case cc.macro.KEY.enter:
                    this.isTop() && this.onClickMua()
                }
            },
            changeNextFocusEditBox: function() {
                for (var t = !1, e = 0, i = this.editboxs.length; e < i; e++)
                    if (o.checkEditBoxFocus(this.editboxs[e])) {
                        o.focusEditBox(this.editboxs[e]),
                        t = !0;
                        break
                    }
                !t && 0 < this.editboxs.length && o.focusEditBox(this.editboxs[0])
            },
            isTop: function() {
                return !cc.RedT.inGame.notice.node.active && !cc.RedT.inGame.loading.active
            },
            clean: function() {
                this.red.string = this.xu.string = this.captcha.string = ""
            },
            onChanger: function(t) {
                var e = n.getOnlyNumberInString(t)
                  , i = n.numberWithCommas(e);
                this.xu.string = n.numberWithCommas(3 * e),
                this.red.string = "0" == i ? "" : i
            },
            onClickMua: function() {
                parseInt(n.isEmpty(this.red.string) || n.getOnlyNumberInString(this.red.string)) < 1e3 ? cc.RedT.inGame.notice.show({
                    title: "MUA XU",
                    text: "S\u1ed1 XU mua XU t\u1ed1i thi\u1ec3u l\xe0 1.000"
                }) : n.isEmpty(this.captcha.string) ? cc.RedT.inGame.notice.show({
                    title: "MUA XU",
                    text: "Vui l\xf2ng nh\u1eadp ch\xednh x\xe1c m\xe3 x\xe1c nh\u1eadn."
                }) : cc.RedT.send({
                    shop: {
                        mua_xu: {
                            red: n.getOnlyNumberInString(this.red.string),
                            captcha: this.captcha.string
                        }
                    }
                })
            },
            initCaptcha: function(t) {
                var e = this
                  , i = new Image;
                i.src = t,
                i.width = 150,
                i.height = 50,
                setTimeout(function() {
                    var t = new cc.Texture2D;
                    t.initWithElement(i),
                    t.handleLoadedTexture();
                    var n = new cc.SpriteFrame(t);
                    e.capchaSprite.spriteFrame = n
                }, 10)
            },
            reCaptcha: function() {
                cc.RedT.send({
                    captcha: "withdrawXu"
                })
            }
        }),
        cc._RF.pop()
    }
    , {
        BrowserUtil: "BrowserUtil",
        Helper: "Helper"
    }],
    subMenuControll: [function(t, e, i) {
        "use strict";
        function n(t) {
            if ("undefined" == typeof Symbol || null == t[Symbol.iterator]) {
                if (Array.isArray(t) || (t = o(t))) {
                    var e = 0
                      , i = function() {};
                    return {
                        s: i,
                        n: function() {
                            return e >= t.length ? {
                                done: !0
                            } : {
                                done: !1,
                                value: t[e++]
                            }
                        },
                        e: function(t) {
                            throw t
                        },
                        f: i
                    }
                }
                throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
            }
            var n, c, s = !0, a = !1;
            return {
                s: function() {
                    n = t[Symbol.iterator]()
                },
                n: function() {
                    var t = n.next();
                    return s = t.done,
                    t
                },
                e: function(t) {
                    a = !0,
                    c = t
                },
                f: function() {
                    try {
                        s || null == n.return || n.return()
                    } finally {
                        if (a)
                            throw c
                    }
                }
            }
        }
        function o(t, e) {
            if (t) {
                if ("string" == typeof t)
                    return c(t, e);
                var i = Object.prototype.toString.call(t).slice(8, -1);
                return "Object" === i && t.constructor && (i = t.constructor.name),
                "Map" === i || "Set" === i ? Array.from(i) : "Arguments" === i || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(i) ? c(t, e) : void 0
            }
        }
        function c(t, e) {
            (null == e || e > t.length) && (e = t.length);
            for (var i = 0, n = new Array(e); i < e; i++)
                n[i] = t[i];
            return n
        }
        cc._RF.push(e, "84987GimdhLo67g4TdXG7dM", "subMenuControll"),
        cc.Class({
            extends: cc.Component,
            properties: {
                items: {
                    default: [],
                    type: cc.Node
                },
                body: {
                    default: [],
                    type: cc.Node
                }
            },
            onLoad: function() {
                for (var t in this.items)
                    this.items[t] = this.items[t].getComponent("subMenuItem")
            },
            onClickItem: function(t) {
                var e, i = n(this.items);
                try {
                    for (i.s(); !(e = i.n()).done; ) {
                        var o = e.value;
                        o.node == t.target ? o.onSelect() : o.offSelect()
                    }
                } catch (t) {
                    i.e(t)
                } finally {
                    i.f()
                }
                var c, s = n(this.body);
                try {
                    for (s.s(); !(c = s.n()).done; ) {
                        var a = c.value;
                        a.name === t.target.name ? a.active = !0 : a.active = !1
                    }
                } catch (t) {
                    s.e(t)
                } finally {
                    s.f()
                }
            }
        }),
        cc._RF.pop()
    }
    , {}],
    subMenuItem: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "19618U18J5J55/yKtlBzkGh", "subMenuItem"),
        cc.Class({
            extends: cc.Component,
            properties: {
                background: cc.Node,
                background2: cc.Node,
                text: cc.Node
            },
            onSelect: function() {
                this.background.active = !1,
                this.background2.active = !0,
                this.text.color = cc.Color.BLACK
            },
            offSelect: function() {
                this.background.active = !0,
                this.background2.active = !1,
                this.text.color = cc.Color.WHITE
            }
        }),
        cc._RF.pop()
    }
    , {}],
    use_reversed_rotateBy: [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "00fb65SD6FLjYcXPkiQtc3S", "use_reversed_rotateBy"),
        cc.RotateBy._reverse = !0,
        cc._RF.pop()
    }
    , {}],
    "use_v2.1.x_cc.Action": [function(t, e, i) {
        "use strict";
        cc._RF.push(e, "c5c32AkWmNMf6JIQRB+AGw8", "use_v2.1.x_cc.Action"),
        cc.macro.ROTATE_ACTION_CCW = !0,
        cc._RF.pop()
    }
    , {}]
}, {}, ["BaseControll", "AngryBird_history", "AngryBird_history_item", "AngryBird_top", "AngryBirds-item", "AngryBirds-itemR", "AngryBirds", "AngryBirds_reelsL", "AngryBirds_reelsR", "BauCua", "BauCua_LichSu", "BauCua_ls_item", "BauCua_linhVat", "BauCua_logMini", "BauCua_top", "BauCua_top_item", "BigBabol", "BigBabol_LichSu", "BigBabol_Top", "BigBabol_line", "BigBabol_main_line", "BigBabol_reel", "BigBabol_reel_item", "Candy", "Candy_bonus_item", "Candy_playBonus", "Candy_dialog", "Candy_history", "Candy_iLine", "Candy_line", "Candy_reel", "Candy_top", "candy_reel_item", "CaoThap", "CaoThap_history", "CaoThap_history_item", "CaoThap_reels", "CaoThap_top", "CaoThap_top_item", "CoTrang", "CoTrang_history", "CoTrang_top", "CoTrang_dialog", "CoTrang_iline", "CoTrang_lines", "CoTrang_bonus_item", "CoTrang_playBonus", "CoTrang_item", "CoTrang_reel", "MegaJ_history", "MegaJ_history_item", "MegaJ_top", "MegaJ_top_item", "MegaJackpot", "Mini3Cay", "Mini3Cay_history", "Mini3Cay_ihistory", "Mini3Cay_reel", "Mini3Cay_top", "MiniPoker", "MiniPoker_LichSu", "MiniPoker_Top", "MiniPoker_reel", "Poker_dialog", "Poker_Player", "Poker", "TaiXiu", "TaiXiuBoard", "TaiXiuBoard_item", "TaiXiuChat", "TaiXiuLichSuPhien", "TaiXiuLichSuPhien_item", "TaiXiuLichSu", "TaiXiuLichSu_item", "TaiXiuMain", "TaiXiuMain_logTips", "TaiXiu_DiaNan", "TaiXiu_efScale", "TaiXiuThongKe", "TaiXiuTop", "TamHung", "TamHung_history", "TamHung_top", "TamHung_dialog", "TamHung_lines", "TamHung_main_line", "TamHung_bonus_item", "TamHung_playBonus", "TamHung_item", "TamHung_reel", "VQRed_dialog", "VQRed_history", "VQRed_history_item", "VQRed_setting", "VQRed_top", "VuongQuocRed", "VuongQuocRed_items", "VQRed_main_line", "VuongQuocRed_line", "VuongQuocRed_playBonus", "VuongQuocRed_reel", "VuongQuocRed_bigWin", "XoSo_MBHistory", "XoSo_MBHistory_item", "kq_xsmb", "MienBac_lo", "MienBac_dauduoi", "MienBac_lo2so", "MienBac_lo3so", "MienBac_lo4so", "MienBac_loxien", "XoSo_MienBac", "XoSo", "XoSo_History", "XoSo_KetQua", "XoSo_Main", "XoSo_Main_Main", "XoSo_select_item", "XocXoc", "XocXoc_dialog", "XocXoc_history", "XocXoc_history_item", "XocXoc_top", "Zeus", "Zeus_history", "Zeus_top", "Zeus_dialog", "Zeus_iline", "Zeus_lines", "Zeus_bonus_item", "Zeus_playBonus", "Zeus_item", "Zeus_reel", "BrowserUtil", "CheckOut", "Config", "DisableClick", "Card", "Helper", "MainAudio", "iconGame", "iconGameBai", "iconGameHu", "iconGameTaiXiu", "itemContentMenu", "itemHeadMenu", "Message", "Pagination", "Pagination_item", "hoverScale", "ThongBaoNoHu", "miniBigWin", "mini_warning", "inputNumber", "md5", "subMenuControll", "subMenuItem", "MainGame", "MainGame1", "DEvent", "EventAngrybird", "EventBigBabol", "EventMiniPoker", "EventTaiXiu", "EventTaiXiu_item", "Dialog", "ForGotPass", "GiftCode", "BaoMat", "DangKyOTP", "DoiMatKhau", "BaoMatGame", "BaoMatTaiKhoan", "CaNhan", "KetSat", "LichSu", "LichSuBank", "LichSuBank_item", "LichSuChuyen", "LichSuChuyen_item", "LichSuMuaXu", "LichSuNapMomo", "LichSuNapMomo_item", "LichSuNap", "LichSuNap_item", "LichSuRut", "LichSuRut_item", "Profile", "Settings", "Bank", "bankNap", "bankRut", "ChuyenRed", "ChuyenRed_daily", "MomoController", "NapRed", "NapRed_itemOne", "NapRed_itemTT", "Shop", "shopMuaTheCao", "shopMuaXu", "TieuRed", "ruttien", "SignIn", "SignName", "SignOut", "SignUp", "TheCao", "TheCao_item", "iMessage", "iMessage_item", "Header", "Menu", "MenuRoom", "MiniPanel", "EventTaiXiu_item1", "dialogHuongDan", "MiniDialog", "PokerNap", "popupMinigame", "popupTopHu", "NewsContents", "NewsItem", "Notice", "bgLoading", "landingSuKien", "popupSuKien", "Splash", "EF_NoHu", "PushNohu", "use_reversed_rotateBy", "use_v2.1.x_cc.Action"]);



