export class ConstructResponseObject {
    static constructCreateUserResponse(createdUser: any) {
        return {
            id: createdUser.id,
            email: createdUser.email,
            status: createdUser.status,
        };
    }
}
