import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document } from "mongoose";

export type UserDocument = User & Document;

@Schema({ timestamps: true, collection: 'users'})
export class User {
    @Prop ({required:[true, "Please add a fill name"], trim :true})
    fullName:string;

    @Prop({
        required:[true, "Please add an email"],
        unique:true,
        trim:true,
        lowercase:true
    })
    email:string;

    @Prop ({required:[true, "Please add a password"], select:false})
    password: string;

    @Prop({ required:true, enum:['customer', 'nurseryOwner']})
    role:string;

    @Prop({
        trim:true,
        required:function(this: User){
            return this.role === 'nurseryOwner';
        }
    })
    nurseryName? : string;

    @Prop({ trim:true})
    nurseryLocation? : string;

    @Prop({trim:true})
    phoneNumber?: string;
}

export const UserSchema = SchemaFactory.createForClass(User);