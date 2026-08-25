import { NextFunction, Request, Response } from "express";
import { T } from "../libs/types/common";
import MemberService from "../models/Member.service";
import { MemberType } from "../libs/enums/member.enum";
import { AdminRequest, LoginInput, MemberInput } from "../libs/types/member";
import Errors, { HttpCode, Message } from "../libs/errors";

const memberService = new MemberService();

const coffeeShopController: T = {};

coffeeShopController.goHome = (req: Request, res: Response) => {
    try {
        console.log("goHome");
        res.render("home");
    } catch (err) {
        console.log("Error, goHome:", err);
        res.redirect("/admin");
    }
};

coffeeShopController.getSignup = (req: Request, res: Response) => {
    try {
        console.log("getSignup");
        res.render("signup");
    } catch (err) {
        console.log("Error, getSignup:", err);
        res.redirect("/admin");
    }
};

coffeeShopController.getLogin = (req: Request, res: Response) => {
    try {
        console.log("getLogin");
        res.render("login");
    } catch (err) {
        console.log("Error, getLogin:", err);
        res.redirect("/admin");
    }
};

coffeeShopController.processSignup = async (
    req: AdminRequest,
    res: Response
) => {
    try {
        console.log("processSignup");
        console.log("req.body:", req.body);

        const file = req.file;

        if (!file)
            throw new Errors(
                HttpCode.BAD_REQUEST,
                Message.SOMETHING_WENT_WRONG
            );

        const newMember: MemberInput = req.body;

        newMember.memberImage = file?.path;

        newMember.memberType = MemberType.COFFEE_SHOP;

        const result = await memberService.processSignup(newMember);

        req.session.member = result;

        req.session.save(function () {
            res.redirect("/admin/product/all");
        });
    } catch (err) {
        console.log("Error, processSignup:", err);

        const message =
            err instanceof Errors
                ? err.message
                : Message.SOMETHING_WENT_WRONG;

        res.send(
            `<script> alert ("${message}"); window.location.replace('/admin/signup')</script>`
        );
    }
};

/**
 * Create a new regular USER from the admin panel.
 * Unlike processSignup (which only allows a single COFFEE_SHOP member),
 * this calls memberService.signup(), which has no "only one" restriction,
 * and forces memberType to USER. Protected by verifyCoffeeShop, so only
 * a logged-in coffee shop admin can create new users.
 */
coffeeShopController.createNewUser = async (
    req: AdminRequest,
    res: Response
) => {
    try {
        console.log("createNewUser");
        console.log("req.body:", req.body);

        const file = req.file;

        if (!file)
            throw new Errors(
                HttpCode.BAD_REQUEST,
                Message.SOMETHING_WENT_WRONG
            );

        const newMember: MemberInput = req.body;

        newMember.memberImage = file?.path;

        newMember.memberType = MemberType.USER;

        const result = await memberService.signup(newMember);

        res.status(HttpCode.CREATED).json({ data: result });
    } catch (err) {
        console.log("Error, createNewUser:", err);

        if (err instanceof Errors) res.status(err.code).json(err);
        else res.status(Errors.standard.code).json(Errors.standard);
    }
};

coffeeShopController.processLogin = async (
    req: AdminRequest,
    res: Response
) => {
    try {
        console.log("processLogin");
        console.log("body:", req.body);

        const input: LoginInput = req.body;

        const result = await memberService.processLogin(input);

        req.session.member = result;

        req.session.save(function () {
            res.redirect("/admin/product/all");
        });
    } catch (err) {
        console.log("Error, processLogin:", err);

        const message =
            err instanceof Errors
                ? err.message
                : Message.SOMETHING_WENT_WRONG;

        res.send(
            `<script> alert ("${message}"); window.location.replace('/admin/login')</script>`
        );
    }
};

coffeeShopController.logout = async (
    req: AdminRequest,
    res: Response
) => {
    try {
        console.log("logout");

        req.session.destroy(function () {
            res.redirect("/admin");
        });
    } catch (err) {
        console.log("Error, logout:", err);
        res.redirect("/admin");
    }
};

coffeeShopController.getUsers = async (
    req: Request,
    res: Response
) => {
    try {
        console.log("getUsers");

        const result = await memberService.getUsers();

        console.log("result:", result);

        res.render("users", { users: result });
    } catch (err) {
        console.log("Error, getUsers:", err);
        res.redirect("/admin/login");
    }
};

coffeeShopController.updateChosenUser = async (
    req: Request,
    res: Response
) => {
    try {
        console.log("updateChosenUser");

        const result = await memberService.updateChosenUser(req.body);

        res.status(HttpCode.OK).json({ data: result });
    } catch (err) {
        console.log("Error, updateChosenUser:", err);

        if (err instanceof Errors)
            res.status(err.code).json(err);
        else
            res.status(Errors.standard.code).json(Errors.standard);
    }
};

coffeeShopController.checkAuthSession = async (
    req: AdminRequest,
    res: Response
) => {
    try {
        console.log("checkAuthSession");

        if (req.session?.member) {
            res.send(
                `<script> alert("${req.session.member.memberNick}") </script>`
            );
        } else {
            res.send(
                `<script> alert ("${Message.NOT_AUTHENTICATED}")</script>`
            );
        }
    } catch (err) {
        console.log("Error, checkAuthSession:", err);
        res.send(err);
    }
};

coffeeShopController.verifyCoffeeShop = (
    req: AdminRequest,
    res: Response,
    next: NextFunction
) => {
    if (
        req.session?.member?.memberType ===
        MemberType.COFFEE_SHOP
    ) {
        req.member = req.session.member;
        next();
    } else {
        const message = Message.NOT_AUTHENTICATED;

        res.send(
            `<script> alert("${message}"); window.location.replace('/admin/login');</script>`
        );
    }
};

export default coffeeShopController;