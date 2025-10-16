"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const token_service_1 = require("../../src/services/token.service");
describe('token.service', () => {
    it('parses duration string in minutes', () => {
        expect((0, token_service_1.parseDuration)('15m')).toBe(900);
    });
    it('parses duration string in hours', () => {
        expect((0, token_service_1.parseDuration)('2h')).toBe(7200);
    });
    it('throws on invalid format', () => {
        expect(() => (0, token_service_1.parseDuration)('invalid')).toThrow('Invalid duration format');
    });
});
//# sourceMappingURL=token.service.test.js.map