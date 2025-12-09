import { Injectable, NotFoundException } from "@nestjs/common";
import { Note } from "./notes.schema";
import { Model } from "mongoose";
import { InjectModel } from "@nestjs/mongoose";

@Injectable()
export class NotesService {
    constructor(@InjectModel(Note.name) private noteModel: Model<Note>) { }

    async createNote(title: string, content: string) {
        return this.noteModel.create({ title, content });
    }

    async getAllNotes(): Promise<Note[]> {
        return this.noteModel.find().exec();
    }

    async getNoteById(id: string): Promise<Note> {
        const note = await this.noteModel.findById(id).exec();
        if (!note) {
            throw new NotFoundException(`Note with ID ${id} not found`);
        }
        return note;
    }

    async updateNote(id: string, attrs: Partial<Note>): Promise<Note> {
        const note = await this.noteModel.findByIdAndUpdate(id, attrs, { new: true }).exec();
        if (!note) {
            throw new NotFoundException(`Note with ID ${id} not found`);
        }
        return note;
    }

    async deleteNote(id: string): Promise<Note> {
        const note = await this.noteModel.findByIdAndDelete(id).exec();
        if (!note) {
            throw new NotFoundException(`Note with ID ${id} not found`);
        }
        return note;
    }
}
