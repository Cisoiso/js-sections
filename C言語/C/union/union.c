#include <unistd.h>

int appeared_before(char **argv, int current_arg, int current_pos)
{
    int arg;
    int i;
    int current;

    current = argv[current_arg][current_pos];
    arg = 1;

    while (arg <= current_arg)
    {
        i = 0;
        while (argv[arg][i] != '\0')
        {

            if (arg == current_arg && i == current_pos)
            {
                return (0);
            }
            if (argv[arg][i] == current)
            {
                return (1);
            }
            i++;
        }
        arg++;
    }

    return (0);
}

int main(int argc, char **argv)
{
    int i;
    int arg;
    if (argc == 3)
    {
        arg = 1;
        while (arg <= 2)
        {
            i = 0;

            while (argv[arg][i] != '\0')
            {
                if (!appeared_before(argv, arg, i))
                {
                    write(1, &argv[arg][i], 1);
                }
                i++;
            }
            arg++;
        }
    }
    write(1, "\n", 1);
    return 0;
}