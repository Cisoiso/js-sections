#include <stdio.h> 

// int step1(void);
// int step2(void);
 int step3(void);
 int step4(int a, int b, int c);
 int step5(void);
 int count(void);
 int step6(void);

int main(void){
    // step1();
    // step2();
    //step3();
    // step4(3,10,5);
    step5();
    step6();
    return 0;

}

int step1(void){
    int a ,b;
    printf("1つ目の整数を入力してください: ");
    scanf("%d", &a);
    printf("2つ目の整数を入力してください: ");
    scanf("%d", &b);
    int sum = a + b;
    int sub = a - b;
    int mul = a * b;
    double div = (double)a / b;
    printf("Sum: %d\n", sum);
    printf("Sub: %d\n", sub);
    printf("Mul: %d\n", mul);
    printf("Div: %f\n", div);
    return 0;
}

int step2(void){
    double a;
    printf("身長を入力してください: ");
    scanf("%lf",&a);
    printf("身長: %.2fcmは%.2fmです。\n",a,a/100);
return 0;
}

int step3(void){
    char a[6];  
    printf("名前を入力してください:");
    scanf("%s",a);
    printf("My name is %s\n",a);

return 0;
}

int step4(int a, int b, int c){
    int min ,max;
    if(a < b && a < c){
        min = a;
    }else if(b < a && b < c){
        min = b;
    }else{
        min = c;
    }
    if(a > b && a > c){
        max = a;
    }else if(b > a && b > c){           
        max = b;
    }else{
        max = c;
    }
    printf("最小値: %d\n", min);
    printf("最大値: %d\n", max);
   

    return 0;
}

int step5(void){
    int num;
    num =count();
    printf("%d\n",num);
    num =count();
    printf("%d\n",num);

    return 0;
}
 int count(void){
    static int count =0;
    count++;
    return count;
 }

 int step6(){
    int *p;
    int a=10;
    p=&a;
    *p=20;
    printf("%d,%x\n",a,&a);
    printf("%d,%x\n",*p,p);

    return 0;
 }