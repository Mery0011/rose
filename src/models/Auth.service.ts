import Errors, { HttpCode, Message } from "../libs/errors";
import { AUTH_TIMER } from "../libs/config";
import { Member } from "../libs/types/member";
import jwt from "jsonwebtoken";


class AuthService {
    readonly secretToken: string;
    constructor() {

        this.secretToken = process.env.SECRET_TOKEN as string;
    }



    public async createToken(payload: Member) {
        return new Promise((resolve, reject) => {
            const duration = `${AUTH_TIMER}h`;
            jwt.sign(
                payload,
                this.secretToken,
                {
                    expiresIn: duration,
                },
                (err, token) => {
                    if (err)
                        reject(
                            new Errors(HttpCode.UNAUTHORIZED, Message.TOKEN_CREATION_FAILED)
                        );
                    else resolve(token as string);
                }
            );
        });
    }

    public async checkAuth(token: string): Promise<Member> {
        let result: Member;
        try {
            result = jwt.verify(token, this.secretToken) as Member;
        } catch {
            throw new Errors(HttpCode.UNAUTHORIZED, Message.NOT_AUTHENTICATED);
        }
        console.log(`--- [AUTH] memberNick: ${result.memberNick} ---`);
        return result;
    }
}
export default AuthService; 