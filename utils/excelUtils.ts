// If your project uses CommonJS (require):
import xlsx from 'xlsx'

export class ExcelUtils {
    // where is the excel file present which is called as filepath
    // which sheet from the excel need to be accessed. 
    // static keyword is used to access the properties of an class without creating an object
    static getExcelData(filepath:string , sheetname:string){
        // readfile --it is used to read the excel file 
        // it will return the value in workbook formet. (it is nothing but excel formet)
try{
       const wb =  xlsx.readFile(filepath)
       const sheet= wb.Sheets[sheetname]
       const data = xlsx.utils.sheet_to_json(sheet)
       return data

    } catch(error){
        console.log(error);
    }
    }
}