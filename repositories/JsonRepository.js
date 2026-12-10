import {readFile, writeFile, mkdir} from 'node:fs/promises';
import path from 'node:path';

export class JsonRepository {
    #dataDirPath;
    #filePath;
    #name;
    #entities = [];

    constructor(name) {
        this.#name = name;
        this.#dataDirPath = path.join(import.meta.dirname, '..', 'data');
        this.#filePath = path.join(this.#dataDirPath, `${this.#name}.json`);
    }

    async init() {
        await mkdir(this.#dataDirPath, {recursive: true});
        try {
            const json = await readFile(this.#filePath, 'utf8');
            this.#entities = JSON.parse(json);
        } catch (error) {
            if (error.code !== 'ENOENT')
                throw error;
            this.#entities = [];
        }
    }

    async save(obj) {
        if (!obj.id) {
            obj.id = this.#findMaxId()
            this.#entities.push(obj)
        } else {
            const existingEntityIndex = this.#entities.findIndex(entity => entity.id === obj.id)
            this.#entities[existingEntityIndex] = obj;
        }
        const json = JSON.stringify(this.#entities);
        await writeFile(this.#filePath, json, 'utf8');
        return obj;
    }

    findAll() {
        return structuredClone(this.#entities);
    }

    findById(id) {
        return structuredClone(this.#entities.find(x => x.id === id));
    }

    #findMaxId() {
        if (this.#entities.length === 0)
            return 1;

        return Math.max(...this.#entities.map(e => e.id)) + 1;
    }
}