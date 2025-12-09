import { Controller, Get, Post, Patch, Delete, Body, Param } from "@nestjs/common";
import { NotesService } from "./notes.services";

@Controller('notes')
export class NotesController {
    constructor(private readonly notesService: NotesService) { }

    @Post()
    async createNote(@Body() body: { title: string, content: string }) {
        return this.notesService.createNote(body.title, body.content);
    }

    @Get()
    async getAllNotes() {
        return this.notesService.getAllNotes();
    }

    @Get(':id')
    async getNoteById(@Param('id') id: string) {
        return this.notesService.getNoteById(id);
    }

    @Patch(':id')
    async updateNote(@Param('id') id: string, @Body() body: { title: string, content: string }) {
        return this.notesService.updateNote(id, body);
    }

    @Delete(':id')
    async deleteNote(@Param('id') id: string) {
        return this.notesService.deleteNote(id);
    }
}
