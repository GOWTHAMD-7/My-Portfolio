var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var LEETCODE_GRAPHQL_URL = 'https://leetcode.com/graphql';
var PROFILE_QUERY = "\n  query getUserProfile($username: String!) {\n    matchedUser(username: $username) {\n      username\n      profile {\n        ranking\n      }\n      submitStats: submitStatsGlobal {\n        acSubmissionNum {\n          difficulty\n          count\n        }\n      }\n      userCalendar {\n        streak\n        totalActiveDays\n        activeYears\n        submissionCalendar\n      }\n    }\n    allQuestionsCount {\n      difficulty\n      count\n    }\n  }\n";
function mapDifficulties(rows) {
    var counts = { total: 0, easy: 0, medium: 0, hard: 0 };
    if (!rows) {
        return counts;
    }
    for (var _i = 0, rows_1 = rows; _i < rows_1.length; _i++) {
        var row = rows_1[_i];
        var key = row.difficulty.toLowerCase();
        if (key === 'all')
            counts.total = row.count;
        else if (key === 'easy')
            counts.easy = row.count;
        else if (key === 'medium')
            counts.medium = row.count;
        else if (key === 'hard')
            counts.hard = row.count;
    }
    return counts;
}
export function fetchLeetCodeStats(username) {
    return __awaiter(this, void 0, void 0, function () {
        var response, json, user, calendar, raw, totalSubmissions;
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m;
        return __generator(this, function (_o) {
            switch (_o.label) {
                case 0: return [4 /*yield*/, fetch(LEETCODE_GRAPHQL_URL, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            Referer: 'https://leetcode.com',
                            'User-Agent': 'Mozilla/5.0',
                        },
                        body: JSON.stringify({
                            query: PROFILE_QUERY,
                            variables: { username: username },
                        }),
                    })];
                case 1:
                    response = _o.sent();
                    if (!response.ok) {
                        throw new Error("LeetCode API returned ".concat(response.status));
                    }
                    return [4 /*yield*/, response.json()];
                case 2:
                    json = (_o.sent());
                    user = (_a = json.data) === null || _a === void 0 ? void 0 : _a.matchedUser;
                    if (!user) {
                        throw new Error("LeetCode user \"".concat(username, "\" not found"));
                    }
                    calendar = {};
                    try {
                        raw = (_b = user.userCalendar) === null || _b === void 0 ? void 0 : _b.submissionCalendar;
                        if (raw) {
                            calendar = JSON.parse(raw);
                        }
                    }
                    catch (_p) {
                        calendar = {};
                    }
                    totalSubmissions = Object.values(calendar).reduce(function (sum, count) { return sum + (Number(count) || 0); }, 0);
                    return [2 /*return*/, {
                            username: user.username || username,
                            ranking: (_d = (_c = user.profile) === null || _c === void 0 ? void 0 : _c.ranking) !== null && _d !== void 0 ? _d : null,
                            solved: mapDifficulties((_e = user.submitStats) === null || _e === void 0 ? void 0 : _e.acSubmissionNum),
                            totals: mapDifficulties((_f = json.data) === null || _f === void 0 ? void 0 : _f.allQuestionsCount),
                            streak: (_h = (_g = user.userCalendar) === null || _g === void 0 ? void 0 : _g.streak) !== null && _h !== void 0 ? _h : 0,
                            totalActiveDays: (_k = (_j = user.userCalendar) === null || _j === void 0 ? void 0 : _j.totalActiveDays) !== null && _k !== void 0 ? _k : 0,
                            activeYears: (_m = (_l = user.userCalendar) === null || _l === void 0 ? void 0 : _l.activeYears) !== null && _m !== void 0 ? _m : [],
                            calendar: calendar,
                            totalSubmissions: totalSubmissions,
                            fetchedAt: new Date().toISOString(),
                            isLive: true,
                        }];
            }
        });
    });
}
