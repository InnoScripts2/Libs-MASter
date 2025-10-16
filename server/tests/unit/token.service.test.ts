import { parseDuration } from '../../src/services/token.service';

describe('token.service', () => {
    it('parses duration string in minutes', () => {
        expect(parseDuration('15m')).toBe(900);
    });

    it('parses duration string in hours', () => {
        expect(parseDuration('2h')).toBe(7200);
    });

    it('throws on invalid format', () => {
        expect(() => parseDuration('invalid')).toThrow('Invalid duration format');
    });
});
