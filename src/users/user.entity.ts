import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  AfterInsert,
  AfterUpdate,
  AfterRemove,
  AfterLoad,
  AfterRecover,
  AfterSoftRemove,
} from 'typeorm';
// import { Exclude } from 'class-transformer';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  email: string;

  @Column()
  // @Exclude() // using interceptors
  password: string;

  @AfterInsert()
  logInsert() {
    console.log(`New user inserted with id: ${this.id}`);
  }

  @AfterUpdate()
  logUpdate() {
    console.log(`User updated with id: ${this.id}`);
  }

  @AfterRemove()
  logRemove() {
    console.log(`User removed with id: ${this.id}`);
  }

  @AfterLoad()
  logLoad() {
    console.log(`User loaded with id: ${this.id}`);
  }

  @AfterRecover()
  logRecover() {
    console.log(`User recovered with id: ${this.id}`);
  }

  @AfterSoftRemove()
  logSoftRemove() {
    console.log(`User soft removed with id: ${this.id}`);
  }
}
