import { User } from "src/users/user.entity";
import { Column, CreateDateColumn, DeleteDateColumn, Entity, JoinColumn, ManyToOne,PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";


@Entity()
export class Tweet {
    @PrimaryGeneratedColumn()
    id: number

    @Column({
        type: "varchar",
        nullable: false,
    })
    text: string;
    @Column({
        type: "varchar",
        nullable: true,
    })
    image?: string;

    @ManyToOne(() => User,(user)=>user.tweets,{onDelete:'CASCADE',eager:true})
    user: User;

    @CreateDateColumn()
    createdAt: Date;
    @UpdateDateColumn()
    updatedAt: Date;
    @DeleteDateColumn()
    deleteAt: Date

}